import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Chapters from '@/components/Chapters'
import Proof from '@/components/Proof'
import Closing from '@/components/Closing'

// Hero, three featured chapters, proof, closing. Experience, How I work, About,
// Education, Leadership, Certifications and the other testimonials move to /about.
export default function Home() {
  return (
    <>
      <Navbar current="/" overlay />
      <main>
        <Hero />
        <Chapters />
        <Proof />
        <Closing />
      </main>
    </>
  )
}
