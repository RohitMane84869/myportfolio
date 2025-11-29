"use client"

import { useDarkMode } from "@/hooks/use-dark-mode"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import EducationSection from "@/components/education-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import ReviewsSection from "@/components/reviews-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

import { FloatingElements } from "@/components/floating-elements"


export default function Home() {
  const { isDarkMode, toggleTheme, isLoaded } = useDarkMode()

  // Prevent flash of unstyled content
  if (!isLoaded) {
    return null
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <FloatingElements />
      <Navigation />

      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <EducationSection />

      <ProjectsSection />
      <ReviewsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
