'use client'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-secondary/50 border-t border-secondary/30 text-foreground py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* About Footer */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">Gokul R S</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Computer Science Engineering Student passionate about building elegant, scalable solutions and pushing the boundaries of what's possible in software architecture.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <div className="flex flex-wrap gap-4">
              <a href="#about" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                About
              </a>
              <a href="#projects" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Projects
              </a>
              <a href="#experience" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Experience
              </a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-accent transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-secondary/30 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Gokul R S. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                LinkedIn
              </a>
              <a href="mailto:your.email@example.com" className="hover:text-accent transition-colors">
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
