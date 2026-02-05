'use client'

import { CheckCircle2 } from 'lucide-react'

interface ExperienceItem {
  title: string
  category: string
  date: string
  description: string
}

const experiences: ExperienceItem[] = [
  {
    title: 'Dean\'s List Scholar',
    category: 'Academic Achievement',
    date: '2023 - Present',
    description: 'Consistent excellence in coursework with a 3.9+ GPA across core CS subjects',
  },
  {
    title: 'System Design Workshop Leader',
    category: 'Leadership & Mentoring',
    date: '2024',
    description: 'Conducted 8-week intensive workshops teaching scalable architecture patterns to 50+ peers',
  },
  {
    title: 'Cybersecurity Certification',
    category: 'Professional Certification',
    date: '2024',
    description: 'Advanced security protocols and threat modeling | Certified by Global Cybersecurity Institute',
  },
  {
    title: 'Full Stack Development Fellowship',
    category: 'Professional Development',
    date: '2023 - 2024',
    description: 'Intensive program covering modern architecture, cloud infrastructure, and production deployments',
  },
  {
    title: 'Open Source Contributions',
    category: 'Community',
    date: '2023 - Present',
    description: '15+ merged PRs across distributed systems and performance optimization projects',
  },
  {
    title: 'Technical Writing & Blogging',
    category: 'Knowledge Sharing',
    date: '2024',
    description: 'Published 12 technical articles on system design and software architecture with 50K+ views',
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 bg-secondary/30 text-foreground">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-0.5 bg-accent"></div>
            <h2 className="font-serif text-sm md:text-base uppercase tracking-widest font-semibold text-accent">
              Journey
            </h2>
          </div>
          <p className="font-serif text-4xl md:text-5xl font-bold text-balance">
            Achievements & Milestones
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {experiences.map((item, index) => (
            <div
              key={index}
              className="group relative pl-8 pb-8 border-l border-secondary/50 hover:border-accent/50 transition-colors duration-300 last:border-l-transparent"
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 top-0 transform -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="w-4 h-4 bg-background border-2 border-secondary rounded-full group-hover:border-accent transition-colors duration-300"></div>
                  <div className="absolute inset-0 w-4 h-4 bg-accent rounded-full opacity-0 group-hover:opacity-30 blur animate-pulse"></div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                {/* Category */}
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="text-xs uppercase tracking-widest font-semibold text-accent">
                    {item.category}
                  </span>
                </div>

                {/* Date */}
                <p className="text-sm text-muted-foreground font-medium">{item.date}</p>

                {/* Title */}
                <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-base text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
