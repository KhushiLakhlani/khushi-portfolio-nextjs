import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import HowIWork from '@/components/HowIWork'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import StarBackground from '@/components/StarBackground'

export default function Home() {
  return (
    <>
      <StarBackground />
      <Navbar />
      {/* overflowX clip: decorative section glows must not cause sideways scrolling on phones */}
      <main style={{ position: 'relative', zIndex: 1, overflowX: 'clip' }}>
        <Hero />
        <Projects />
        <Experience />
        <HowIWork />
        <About />
        <Testimonials />
        <Contact />
      </main>
    </>
  )
}
