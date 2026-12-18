import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Chapters from '@/components/Chapters'
import Experience from '@/components/Experience'
import Proof from '@/components/Proof'
import AboutTeaser from '@/components/AboutTeaser'
import Closing from '@/components/Closing'

// Hero, experience, proof, a short about, three featured projects (then
// "Explore all projects"), connect, footer. The rest lives on /work and /about.
export default function Home() {
  return (
    <>
      <Navbar current="/" overlay />
      <main>
        <Hero />
        <Experience />
        <Proof />
        <AboutTeaser />
        <Chapters />
        <Closing />
      </main>
    </>
  )
}
