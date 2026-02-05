'use client'

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-secondary/30 text-foreground">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-0.5 bg-accent"></div>
            <h2 className="font-serif text-sm md:text-base uppercase tracking-widest font-semibold text-accent">
              About
            </h2>
          </div>
          <p className="font-serif text-4xl md:text-5xl font-bold text-balance">
            Driven by curiosity and precision
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Main Bio */}
          <div className="space-y-6">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I'm a Computer Science Engineering student passionate about building elegant, scalable solutions. My approach combines theoretical rigor with practical problem-solving, focusing on system design, cybersecurity, and software architecture.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              I believe great engineering is about anticipating future challenges and designing systems that are both robust and maintainable. Every project is an opportunity to refine my craft and deepen my understanding of technology's potential.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="space-y-8">
            {/* Education */}
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-semibold text-foreground">Education</h3>
              <div className="space-y-2">
                <p className="font-medium text-foreground">B.Tech - Computer Science Engineering</p>
                <p className="text-sm text-muted-foreground">Currently pursuing | Excellence & Leadership Track</p>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-semibold text-foreground">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['Python', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'SQL', 'System Design', 'API Design'].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm bg-secondary/50 border border-secondary text-foreground rounded-full hover:bg-accent/10 hover:border-accent transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="space-y-3">
              <h3 className="font-serif text-lg font-semibold text-foreground">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['Problem Solving', 'Leadership', 'Communication', 'Analytical Thinking', 'Mentoring'].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm bg-secondary/50 border border-secondary text-foreground rounded-full hover:bg-accent/10 hover:border-accent transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
