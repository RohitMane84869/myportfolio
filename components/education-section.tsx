"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export default function EducationSection() {
  const education = [
    {
      school: "Visvesvaraya Technological University (VTU), Karnataka",
      year: "2022 – 2026",
      degree: "Bachelor of Engineering (B.E.) in Computer Science & Engineering",
      details: "Specialization: Software Engineering, Programming, and Web/App Development. Learned core CS fundamentals, operating systems, DBMS, algorithms, and OOP. Built academic and mini-projects in Java, Python, and AI. Participated in coding and tech-related college activities.",
    },
    {
      school: "J A PU College, Athani",
      year: "2020 – 2022",
      degree: "12th Grade (PUC) – Science Stream",
      details: "Subjects: Physics, Chemistry, Mathematics (PCM). Built analytical and problem-solving skills. Developed strong interest in engineering and technology.",
    },
    {
      school: "Government School, Siddewadi",
      year: "2018 – 2020",
      degree: "10th Grade (SSLC)",
      details: "Strong academic foundation. Developed early interest in computers and technology.",
    },
  ]

  return (
    <section id="education" className="py-24 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">Learning Path</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">Education</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>
          </ScrollReveal>

          <div className="relative max-w-4xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20"></div>
            <div className="space-y-12">
              {education.map((edu, idx) => (
                <ScrollReveal key={idx} direction="up" delay={idx * 100}>
                  <div className="relative flex items-start gap-10">
                    <div className="relative z-10 p-4 bg-gradient-to-br from-primary to-accent rounded-full shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      </svg>
                    </div>
                    <div className="flex-1 bg-background rounded-xl border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 p-8">
                      <div className="space-y-4">
                        <span className="inline-flex items-center justify-center px-6 py-3 bg-slate-800 text-white text-sm font-medium rounded-full tracking-wide">
                          {edu.year.replace('–', ' – ')}
                        </span>
                        <div>
                          <h3 className="text-xl md:text-2xl font-bold text-foreground leading-tight">{edu.degree}</h3>
                          <p className="text-primary font-semibold text-lg mt-2">{edu.school}</p>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">{edu.details}</p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-16"></div>
      </div>
    </section>
  )
}
