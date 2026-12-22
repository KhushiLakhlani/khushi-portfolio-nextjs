// Writes every frame of a video as numbered PNGs, using macOS AVFoundation (no ffmpeg needed).
// Usage: swift scripts/extract-frames.swift <video> <outdir>
import AVFoundation
import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 3 else {
  FileHandle.standardError.write("usage: extract-frames.swift <video> <outdir>\n".data(using: .utf8)!)
  exit(2)
}
let asset = AVURLAsset(url: URL(fileURLWithPath: args[1]))
let outDir = URL(fileURLWithPath: args[2], isDirectory: true)
try FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)

// The loaders run off the main actor and finish on the main run loop, so the wait
// below keeps that loop turning (blocking it with a semaphore deadlocks on newer
// Swift toolchains).
var loaded = false
var fps: Float = 0
var duration = CMTime.zero
Task.detached {
  let track = try await asset.loadTracks(withMediaType: .video).first!
  fps = try await track.load(.nominalFrameRate)
  duration = try await asset.load(.duration)
  loaded = true
}
while !loaded { RunLoop.main.run(until: Date().addingTimeInterval(0.01)) }

let gen = AVAssetImageGenerator(asset: asset)
gen.appliesPreferredTrackTransform = true
gen.requestedTimeToleranceBefore = .zero
gen.requestedTimeToleranceAfter = .zero

let count = Int((duration.seconds * Double(fps)).rounded(.down))
var written = 0
for i in 0..<count {
  // sample the middle of each frame's display interval so rounding never lands on a neighbour
  let t = CMTime(seconds: (Double(i) + 0.5) / Double(fps), preferredTimescale: 60000)
  guard let image = try? gen.copyCGImage(at: t, actualTime: nil) else { continue }
  let url = outDir.appendingPathComponent(String(format: "%04d.png", written))
  let dest = CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(dest, image, nil)
  CGImageDestinationFinalize(dest)
  written += 1
}
print("\(written) frames at \(fps) fps -> \(outDir.path)")
