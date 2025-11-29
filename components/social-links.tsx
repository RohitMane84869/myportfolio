"use client"

import type React from "react"
import { Github, Linkedin, Mail, Instagram } from "lucide-react"

interface SocialLink {
  name: string
  href: string
  icon: React.ReactNode
  label: string
}

export function SocialLinks({ className = "" }: { className?: string }) {
  const socialLinks: SocialLink[] = [
    {
      name: "GitHub",
      href: "https://github.com/RohitMane84869",
      icon: <Github size={20} />,
      label: "GitHub profile",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/rohit-mane-6b323a37b/",
      icon: <Linkedin size={20} />,
      label: "LinkedIn profile",
    },
    {
      name: "X",
      href: "https://x.com/rohitsmane765",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      label: "X profile",
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: <Instagram size={20} />,
      label: "Instagram profile",
    },

    {
      name: "Email",
      href: "mailto:rohitsmane765@gmail.com",
      icon: <Mail size={20} />,
      label: "Send email",
    },
  ]

  return (
    <div className={`flex gap-3 ${className}`}>
      {socialLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          aria-label={link.label}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card hover:bg-primary/10 transition-all duration-300 hover:border-primary hover:text-primary"
        >
          <span className="relative z-10 flex items-center justify-center text-foreground group-hover:text-primary transition-colors">
            {link.icon}
          </span>
          <span className="absolute bottom-full mb-2 px-2 py-1 rounded bg-foreground text-background text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            {link.name}
          </span>
        </a>
      ))}
    </div>
  )
}
