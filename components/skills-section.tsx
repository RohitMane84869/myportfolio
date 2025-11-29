"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export default function SkillsSection() {
  const skills = {
    technical: [
      { name: "Java Programming & OOP", level: 92 },
      { name: "Python (AI, ML, Data Science)", level: 90 },
      { name: "Web Development (HTML, CSS, JavaScript)", level: 85 },
      { name: "Data Structures & Algorithms (DSA)", level: 90 },
      { name: "Database Design (MySQL / Firebase)", level: 83 },
    ],
    soft: [
      { name: "Problem Solving", level: 92 },
      { name: "Communication", level: 88 },
      { name: "Attention to Detail", level: 90 },
      { name: "Time Management", level: 88 },
      { name: "Self-Learning & Initiative", level: 91 },
    ],
  }

  const languages = [
    { name: "Java", level: 90 },
    { name: "Python", level: 85 },
    { name: "SQL", level: 80 },
    { name: "MongoDB", level: 75 },
  ]

  const tools = ["VS Code", "Git", "Docker", "AWS", "Figma", "Postman", "GitHub", "Vercel"]

  const SkillBar = ({ name, level }: { name: string; level: number }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="font-medium text-foreground text-sm md:text-base">{name}</span>
        <span className="text-sm text-accent font-semibold">{level}%</span>
      </div>
      <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  )

  return (
    <section id="skills" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">Expertise</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">Skills & Expertise</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Technical Skills */}
            <ScrollReveal direction="left" delay={0}>
              <div className="space-y-8">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">Technical Skills</h3>
                <div className="space-y-6">
                  {skills.technical.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Soft Skills */}
            <ScrollReveal direction="right" delay={100}>
              <div className="space-y-8">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">Soft Skills</h3>
                <div className="space-y-6">
                  {skills.soft.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Programming Languages & Tools */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-border/50">
            {/* Languages */}
            <ScrollReveal direction="left" delay={0}>
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-foreground">Programming Languages</h3>
                <div className="space-y-6">
                  {languages.map((lang) => (
                    <SkillBar key={lang.name} name={lang.name} level={lang.level} />
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Tools */}
            <ScrollReveal direction="right" delay={100}>
              <div className="space-y-8">
                <h3 className="text-2xl font-bold text-foreground">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-3">
                  {tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-4 py-2.5 bg-primary/8 text-primary border border-primary/20 rounded-full font-medium hover:bg-primary/15 hover:border-primary/40 transition-all duration-300 text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-16"></div>
      </div>
    </section>
  )
}
