"use client"

import { Star } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      author: "John Smith",
      role: "CEO, Tech Solutions Inc",
      rating: 5,
      comment:
        "Exceptional work! The developer delivered a robust solution ahead of schedule. Highly recommended for any complex projects.",
      avatar: "/professional-avatar.png",
    },
    {
      id: 2,
      author: "Sarah Johnson",
      role: "Product Manager, Digital Agency",
      rating: 5,
      comment:
        "Great attention to detail and excellent communication throughout the project. The final product exceeded our expectations.",
      avatar: "/professional-avatar.png",
    },
    {
      id: 3,
      author: "Mike Chen",
      role: "Founder, StartUp Co",
      rating: 4,
      comment:
        "Very skilled developer with deep knowledge of modern tech stack. Would definitely work with again on future projects.",
      avatar: "/professional-avatar.png",
    },
  ]

  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary uppercase tracking-widest">Testimonials</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">Client Reviews</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>
          </ScrollReveal>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <ScrollReveal key={review.id} direction="up" delay={idx * 100}>
                <div className="p-8 bg-card border border-border/50 rounded-xl hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full flex flex-col space-y-6">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={i < review.rating ? "fill-accent text-accent" : "text-border"}
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-muted-foreground leading-relaxed flex-grow text-sm md:text-base">
                    &quot;{review.comment}&quot;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-6 border-t border-border/50">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex-shrink-0"></div>
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground text-sm">{review.author}</p>
                      <p className="text-xs text-muted-foreground">{review.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Add Review CTA */}
          <ScrollReveal direction="up" delay={300}>
            <div className="mt-8 p-8 md:p-12 bg-gradient-to-r from-primary/8 to-accent/8 border border-primary/20 rounded-xl text-center space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">Had a great experience?</h3>
              <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
                Share your feedback and help others discover my work!
              </p>
              <a 
                href="#contact" 
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-accent transition-all duration-300 inline-block text-sm md:text-base shadow-lg hover:shadow-xl"
              >
                Leave a Review
              </a>
            </div>
          </ScrollReveal>
        </div>
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-16"></div>
      </div>
    </section>
  )
}
