import { Suspense } from 'react'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import Contact from '@/components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center">
            Loading...
          </div>
        }
      >
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </Suspense>
    </div>
  )
}

export default App
