"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Loader2, CheckCircle, AlertCircle } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    
    try {
      const formData2 = new FormData()
      formData2.append('name', formData.name)
      formData2.append('email', formData.email)
      formData2.append('message', formData.message)
      formData2.append('_captcha', 'false')
      
      await fetch('https://formsubmit.co/rohitsmane765@gmail.com', {
        method: 'POST',
        body: formData2
      })
      
      setStatus("success")
      setFormData({ name: "", email: "", message: "" })
    } catch (error) {
      setStatus("error")
      setErrorMessage("Failed to send message. Please try again.")
    }
    
    setTimeout(() => setStatus("idle"), 3000)
  }

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-to-b from-background to-card/20">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-16">
          <ScrollReveal direction="up">
            <div className="text-center space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">Let's Connect</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">Get In Touch</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto"></div>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Have a project in mind? Let&apos;s collaborate and create something amazing together!
              </p>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="up" delay={100}>
            <div className="bg-card border border-border/50 rounded-xl p-8 md:p-10 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name and Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border/50 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-foreground text-base"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border/50 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-foreground text-base"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border/50 rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none text-foreground text-base"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-accent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base shadow-lg hover:shadow-xl"
                >
                  {status === "loading" && <Loader2 size={20} className="animate-spin" />}
                  {status === "idle" && "Send Message"}

                </button>

                {/* Status Messages */}
                {status === "success" && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-800">
                    <CheckCircle size={20} />
                    <span>Message sent successfully! I&apos;ll get back to you soon.</span>
                  </div>
                )}

                {status === "error" && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-800">
                    <AlertCircle size={20} />
                    <span>{errorMessage}</span>
                  </div>
                )}
              </form>
            </div>
          </ScrollReveal>

          {/* Alternative Contact Methods */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                href: "mailto:rohitsmane765@gmail.com",
                icon: <Mail className="w-8 h-8 text-accent mx-auto mb-3" />,
                title: "Email",
                description: "rohitsmane765@gmail.com",
              },
              {
                href: "https://linkedin.com",
                icon: (
                  <svg className="w-8 h-8 text-accent mx-auto mb-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                  </svg>
                ),
                title: "LinkedIn",
                description: "Connect with me",
              },
              {
                href: "https://github.com",
                icon: (
                  <svg className="w-8 h-8 text-accent mx-auto mb-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                ),
                title: "GitHub",
                description: "View my projects",
              },
            ].map((contact, idx) => (
              <ScrollReveal key={idx} direction="up" delay={150 * idx}>
                <a
                  href={contact.href}
                  className="p-6 bg-card border border-border/50 rounded-lg text-center hover:border-accent hover:shadow-lg transition-all duration-300"
                >
                  {contact.icon}
                  <p className="font-semibold text-foreground">{contact.title}</p>
                  <p className="text-sm text-muted-foreground">{contact.description}</p>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-16"></div>
      </div>
    </section>
  )
}
