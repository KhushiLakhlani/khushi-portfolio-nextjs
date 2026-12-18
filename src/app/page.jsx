import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutTeaser from '@/components/AboutTeaser'
import Experience from '@/components/Experience'
import Closing from '@/components/Closing'

// Hero, a short about, experience, connect, footer. Projects live on
// /projects; the rest of the story on /work and /about.
export default function Home() {
  return (
    <>
      <Navbar current="/" overlay />
      <main>
        <Hero />
        <AboutTeaser />
        <Experience />
        <Closing />
      </main>
    </>
  )
}
