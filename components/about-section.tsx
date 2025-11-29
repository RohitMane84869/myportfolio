"use client"

import { ScrollReveal } from "@/components/scroll-reveal"

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 bg-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal direction="left" delay={0}>
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">About Me</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a passionate developer with a strong eye for design and a deep love for building smooth, user-friendly digital experiences.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My journey in tech began with curiosity and has grown into a dedication to creating practical, innovative solutions through apps, websites, and AI-powered tools.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I believe in writing clean code, designing with purpose, and continuously learning to improve my skills. Whether it's AI, web development, or UI/UX design, I enjoy turning ideas into real, meaningful products.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <h3 className="text-xl font-bold text-foreground">My Interests</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                    AI & Machine Learning
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                    Data Science & Analytics
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                    Software Engineering
                  </li>
                </ul>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100}>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">Experience Highlights</h3>
              <div className="space-y-4">
                <div className="p-6 bg-background rounded-xl border border-border">
                  <p className="text-sm text-primary font-semibold">2025 (July – August)</p>
                  <h4 className="text-lg font-bold text-foreground mt-2">Software Development Engineer Intern</h4>
                  <p className="text-muted-foreground text-sm mt-1">Bluestock Fintech</p>
                  <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                    Worked on frontend & backend tasks. Implemented features and fixed bugs. Improved UI and collaborated with mentors. Gained real-world software development experience.
                  </p>
                </div>

                <div className="p-6 bg-background rounded-xl border border-border">
                  <p className="text-sm text-primary font-semibold">2022 – 2023</p>
                  <h4 className="text-lg font-bold text-foreground mt-2">Freelance & Academic Projects Developer</h4>
                  <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                    Built websites for blogs & tools. Created full-stack mini projects. Designed UI/UX in Figma. Completed multiple college projects.
                  </p>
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
