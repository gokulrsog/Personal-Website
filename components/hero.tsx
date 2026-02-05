'use client'

import { ChevronDown } from 'lucide-react'

export function Hero() {
  const scrollToNext = () => {
    const aboutSection = document.getElementById('about')
    aboutSection?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-background text-foreground px-4 py-20">
      {/* Content */}
      <div className="max-w-4xl w-full space-y-8 text-center">
        {/* Name */}
        <div className="space-y-6">
          <h1 className="font-serif text-6xl md:text-7xl font-bold tracking-tight fade-in">
            Gokul R S
          </h1>
          <p className="text-accent font-medium text-sm tracking-widest uppercase fade-in-delay-1">
            Computer Science Engineering Student
          </p>
        </div>

        {/* Tagline */}
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed fade-in-delay-2 italic">
            Solving problems with engineering discipline, building scalable systems, and pursuing excellence in software architecture.
          </p>
          <div className="w-24 h-1 bg-accent mx-auto fade-in-delay-3"></div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-delay-3">
        <button
          onClick={scrollToNext}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors duration-300 group"
          aria-label="Scroll to about section"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Explore</span>
          <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
        </button>
      </div>
    </section>
  )
}
