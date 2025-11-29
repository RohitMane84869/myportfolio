"use client"

import type React from "react"

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiFigma,
  SiPython,
  SiTensorflow,
  SiAmazon,
  SiJavascript,
  SiCplusplus,
  SiHtml5,
  SiCss3,
} from "react-icons/si"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function TechnologiesSection() {
  const technologies = {
    languages: [
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: "#3776AB" },

      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#1572B6" },
    ],
    frontend: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
    ],
    backend: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    ],
    databases: [
      { name: "MongoDB", icon: SiMongodb, color: "#13AA52" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
    ],
    tools: [
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Git", icon: SiGit, color: "#F1502F" },
      { name: "AWS", icon: SiAmazon, color: "#FF9900" },
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    ],
    ml: [{ name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" }],
  }

  interface TechItem {
    name: string
    icon: React.ComponentType<{ size: number; color: string }>
    color: string
  }

  const TechCard = ({ tech }: { tech: TechItem }) => (
    <div className="group relative">
      <div className="flex flex-col items-center gap-4 p-6 rounded-xl bg-white/80 border border-gray-200 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:bg-white">
        <div className="p-4 rounded-lg bg-gray-50 group-hover:bg-gray-100 transition-colors duration-300">
          <tech.icon size={32} color={tech.color} />
        </div>
        <span className="text-sm font-medium text-foreground text-center">{tech.name}</span>
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-300 pointer-events-none"></div>
      </div>
    </div>
  )

  return (
    <section id="technologies" className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">Tech Stack</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">Technologies & Tools</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
              <p className="text-lg text-muted-foreground max-w-2xl">
                A comprehensive collection of cutting-edge technologies and tools I use to build scalable, efficient,
                and modern applications.
              </p>
            </div>
          </ScrollReveal>

          {/* Technology Categories */}
          <div className="space-y-12">
            {/* Programming Languages */}
            <ScrollReveal direction="up" delay={0}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  Programming Languages
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {technologies.languages.map((tech) => (
                    <TechCard key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Frontend */}
            <ScrollReveal direction="left" delay={0}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  Frontend Development
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {technologies.frontend.map((tech) => (
                    <TechCard key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Backend */}
            <ScrollReveal direction="right" delay={100}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  Backend Development
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {technologies.backend.map((tech) => (
                    <TechCard key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Databases */}
            <ScrollReveal direction="left" delay={0}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  Databases & Storage
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {technologies.databases.map((tech) => (
                    <TechCard key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Tools & DevOps */}
            <ScrollReveal direction="right" delay={100}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  Tools & DevOps
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {technologies.tools.map((tech) => (
                    <TechCard key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Machine Learning */}
            <ScrollReveal direction="left" delay={0}>
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-accent rounded-full"></div>
                  Machine Learning & AI
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {technologies.ml.map((tech) => (
                    <TechCard key={tech.name} tech={tech} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
