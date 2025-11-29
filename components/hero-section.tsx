"use client"
import Link from "next/link"
import { Download } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SocialLinks } from "@/components/social-links"
import { ProfilePhoto } from "@/components/profile-photo"

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo Section - Left Side */}
          <ScrollReveal direction="left" delay={0} className="flex items-center justify-center order-2 lg:order-1">
            <div className="w-full max-w-md aspect-square">
              <ProfilePhoto />
            </div>
          </ScrollReveal>

          {/* Text Content - Right Side */}
          <ScrollReveal direction="right" delay={200} className="flex flex-col justify-center order-1 lg:order-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-base font-semibold text-primary uppercase tracking-widest">Hello, I&apos;m</p>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-primary">Rohit Mane</h1>

                <p className="text-2xl md:text-3xl font-semibold text-muted-foreground">
                  Full Stack Developer & Software Engineer
                </p>
              </div>

              {/* Description paragraph */}
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg font-light tracking-wide">
                Passionate software developer focused on building smart, user-friendly digital solutions. I love turning
                real-world problems into efficient applications with clean code and modern technologies.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <a
                  href="/RohitResume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 group text-base"
                >
                  <Download size={20} />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border-2 border-muted rounded-lg font-semibold hover:border-primary hover:bg-primary/5 transition-all duration-300 flex items-center justify-center gap-2 text-base text-foreground"
                >
                  Contact Me
                </a>
              </div>

              <div className="pt-8 border-t border-border">
                <div className="flex gap-6">
                  <SocialLinks />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-16"></div>
      </div>
    </section>
  )
}
