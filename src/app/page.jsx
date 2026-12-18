import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutTeaser from '@/components/AboutTeaser'
import Experience from '@/components/Experience'
import Proof from '@/components/Proof'
import Closing from '@/components/Closing'

// Hero, a short about, experience, Michael's quote, connect, footer. Projects
// live on /projects; the rest of the story on /work and /about.
export default function Home() {
  return (
    <>
      <Navbar current="/" overlay />
      <main>
        <Hero />
        <AboutTeaser />
        <Experience />
        <Proof />
        <Closing />
      </main>
    </>
  )
}
