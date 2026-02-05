'use client'

import React from "react"

import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { useState } from 'react'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate submission
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="mb-16 space-y-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-0.5 bg-accent"></div>
            <h2 className="font-serif text-sm md:text-base uppercase tracking-widest font-semibold text-accent">
              Get In Touch
            </h2>
            <div className="w-12 h-0.5 bg-accent"></div>
          </div>
          <p className="font-serif text-4xl md:text-5xl font-bold text-balance">
            Let's build something great
          </p>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always interested in discussing new projects, innovative ideas, or opportunities to collaborate. Feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-foreground">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-3 bg-secondary/20 border border-secondary/50 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-foreground">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="w-full px-4 py-3 bg-secondary/20 border border-secondary/50 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or inquiry..."
                rows={5}
                required
                className="w-full px-4 py-3 bg-secondary/20 border border-secondary/50 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              {submitted ? (
                <>
                  <span>Message sent!</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Contact Links */}
          <div className="space-y-8">
            {/* Email */}
            <div className="group">
              <a
                href="mailto:your.email@example.com"
                className="flex items-start gap-4 p-6 border border-secondary/50 rounded-lg bg-secondary/20 hover:bg-secondary/40 hover:border-accent/50 transition-all duration-300"
              >
                <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div className="space-y-1">
                  <p className="font-semibold text-foreground group-hover:text-accent transition-colors">Email</p>
                  <p className="text-sm text-muted-foreground">your.email@example.com</p>
                </div>
              </a>
            </div>

            {/* GitHub */}
            <div className="group">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-6 border border-secondary/50 rounded-lg bg-secondary/20 hover:bg-secondary/40 hover:border-accent/50 transition-all duration-300"
              >
                <Github className="w-6 h-6 text-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div className="space-y-1">
                  <p className="font-semibold text-foreground group-hover:text-accent transition-colors">GitHub</p>
                  <p className="text-sm text-muted-foreground">github.com/yourusername</p>
                </div>
              </a>
            </div>

            {/* LinkedIn */}
            <div className="group">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-6 border border-secondary/50 rounded-lg bg-secondary/20 hover:bg-secondary/40 hover:border-accent/50 transition-all duration-300"
              >
                <Linkedin className="w-6 h-6 text-accent flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                <div className="space-y-1">
                  <p className="font-semibold text-foreground group-hover:text-accent transition-colors">LinkedIn</p>
                  <p className="text-sm text-muted-foreground">linkedin.com/in/yourusername</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
