"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SocialLinks } from "@/components/social-links"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <footer className="bg-card/50 border-t border-border/50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal direction="up" delay={0}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground">Rohit Mane</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Building beautiful and functional digital experiences. Let&apos;s create something amazing together.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground">Quick Links</h3>
              <div className="grid grid-cols-2 gap-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-accent transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground">Connect</h3>
              <SocialLinks />
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Rohit Mane. All rights reserved. Built with dedication
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground flex-wrap justify-center">
            <Link href="#" className="hover:text-accent transition-colors font-medium">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-accent transition-colors font-medium">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
