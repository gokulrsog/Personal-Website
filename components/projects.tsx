'use client'

import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface Project {
  title: string
  description: string
  problem: string
  solution: string
  technologies: string[]
  outcome: string
}

const projects: Project[] = [
  {
    title: 'Distributed Cache System',
    description: 'High-performance in-memory caching layer with automatic invalidation',
    problem: 'Database bottleneck causing 40% latency increase under peak load',
    solution: 'Built distributed cache with consistent hashing and TTL-based eviction',
    technologies: ['Python', 'Redis', 'gRPC', 'Protocol Buffers'],
    outcome: '60% reduction in database queries, 5x throughput improvement',
  },
  {
    title: 'Microservices Architecture Migration',
    description: 'Transitioned monolithic application to scalable microservices',
    problem: 'Monolithic codebase causing deployment bottlenecks and scaling issues',
    solution: 'Designed service boundaries, implemented API gateway and service mesh',
    technologies: ['Docker', 'Kubernetes', 'gRPC', 'Node.js', 'PostgreSQL'],
    outcome: 'Independent scaling, 3x faster deployments, improved team autonomy',
  },
  {
    title: 'Real-time Analytics Pipeline',
    description: 'Event-driven system for processing 1M+ events per second',
    problem: 'Need for real-time insights from streaming data without data loss',
    solution: 'Built event streaming architecture with fault-tolerant processing',
    technologies: ['Kafka', 'Apache Spark', 'ClickHouse', 'TypeScript'],
    outcome: 'Sub-second latency, 99.99% reliability, enabled data-driven decisions',
  },
]

export function Projects() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = itemRefs.current.indexOf(entry.target as HTMLDivElement)
            if (index !== -1 && !visibleItems.includes(index)) {
              setVisibleItems((prev) => [...prev, index])
            }
          }
        })
      },
      { threshold: 0.1 }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [visibleItems])

  return (
    <section id="projects" className="py-20 md:py-32 bg-background text-foreground">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 space-y-6 fade-in-up">
          <div className="flex items-center gap-4">
            <div className="w-12 h-0.5 bg-accent"></div>
            <h2 className="font-serif text-sm md:text-base uppercase tracking-widest font-semibold text-accent">
              Featured Work
            </h2>
          </div>
          <p className="font-serif text-4xl md:text-5xl font-bold text-balance">
            Projects & Case Studies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <article
              key={index}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              className={`group relative border border-secondary/50 rounded-lg p-8 md:p-10 bg-secondary/20 hover:bg-secondary/40 transition-all duration-500 hover:border-accent/50 ${
                visibleItems.includes(index) ? 'fade-in-up' : 'opacity-0'
              }`}
              style={
                visibleItems.includes(index)
                  ? { animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }
                  : undefined
              }
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground">{project.description}</p>
                </div>
                <ArrowUpRight className="w-6 h-6 text-accent flex-shrink-0 ml-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>

              {/* Content Grid */}
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                {/* Problem */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-accent uppercase text-xs tracking-widest">Problem</h4>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{project.problem}</p>
                </div>

                {/* Solution */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-accent uppercase text-xs tracking-widest">Solution</h4>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{project.solution}</p>
                </div>

                {/* Outcome */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-accent uppercase text-xs tracking-widest">Outcome</h4>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{project.outcome}</p>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs bg-accent/10 border border-accent/30 text-accent rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
