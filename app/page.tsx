'use client'

import Hero from '@/components/Hero'
import Process from '@/components/Process'
import Projects from '@/components/Projects'
import IdeasInRealTime from '@/components/IdeasInRealTime'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import SmoothScroll from '@/components/SmoothScroll'
import CustomCursor from '@/components/CustomCursor'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Navigation />
      <main className="relative">
        <Hero />
        <Process />
        <Projects />
        <IdeasInRealTime />
        <Skills />
        <Contact />
      </main>
    </SmoothScroll>
  )
}
