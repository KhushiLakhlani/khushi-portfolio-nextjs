import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Chapters from '@/components/Chapters'
import Experience from '@/components/Experience'
import Proof from '@/components/Proof'
import Closing from '@/components/Closing'

// Hero, three featured projects (then "Explore all projects"), experience,
// proof, connect, footer. The rest of the story lives on /work and /about.
export default function Home() {
  return (
    <>
      <Navbar current="/" overlay />
      <main>
        <Hero />
        <Chapters />
        <Experience />
        <Proof />
        <Closing />
      </main>
    </>
  )
}
