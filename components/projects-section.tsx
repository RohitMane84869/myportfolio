"use client"

import { useState } from "react"
import { Star, Github, ExternalLink, Plus, X } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const projects = [
    {
      id: 1,
      title: "Hospital Management System",
      description:
        "A complete system to manage patient details, doctor profiles, billing, appointments, rooms, and medical reports with real-time updates.",
      detailedDescription: "This comprehensive Hospital Management System leverages modern web technologies to streamline healthcare operations. Built with React for dynamic user interfaces and Node.js for robust backend services, the system implements RESTful APIs for seamless data exchange. MongoDB provides flexible document storage for patient records, while Express.js handles routing and middleware. Key features include role-based authentication, real-time notifications, automated billing calculations, appointment scheduling algorithms, and comprehensive reporting dashboards. The system follows HIPAA compliance standards and implements data encryption for patient privacy.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      rating: 4.8,
      reviews: 24,
      image: "/hospital-dashboard.jpg",
      github: "#",
      demo: "#",
    },
    {
      id: 2,
      title: "Smart Agriculture Android App",
      description:
        "Provides weather-based farming suggestions, market price updates, government schemes, and water management tools for modern agriculture.",
      detailedDescription: "This Android application integrates IoT sensors, weather APIs, and machine learning algorithms to provide precision agriculture solutions. The app uses real-time weather data from meteorological APIs to generate crop-specific recommendations. Machine learning models analyze soil conditions, moisture levels, and historical yield data to optimize farming decisions. Features include GPS-based field mapping, automated irrigation scheduling, pest detection using image recognition, market price prediction models, and integration with government agricultural schemes. The backend Python services handle data processing and ML model inference.",
      technologies: ["Android", "Python", "API", "Machine Learning"],
      rating: 4.6,
      reviews: 18,
      image: "/agriculture-app.jpg",
      github: "#",
      demo: "#",
    },
    {
      id: 3,
      title: "CroFiPy - Crop Prediction System",
      description:
        "ML-based system for disease detection, fertilizer prediction, and crop recommendations using computer vision and data analytics.",
      detailedDescription: "CroFiPy employs advanced computer vision and deep learning techniques for agricultural intelligence. The system uses Convolutional Neural Networks (CNNs) trained on extensive crop disease datasets to identify plant diseases from leaf images with 95%+ accuracy. TensorFlow powers the ML pipeline, while Django provides a robust web framework for the backend API. The React frontend offers an intuitive interface for farmers to upload images and receive instant diagnoses. Key algorithms include image preprocessing using OpenCV, feature extraction through pre-trained models, and ensemble methods for improved prediction accuracy. The system also incorporates soil analysis data and weather patterns to recommend optimal fertilizer compositions.",
      technologies: ["Python", "TensorFlow", "React", "Django"],
      rating: 4.9,
      reviews: 32,
      image: "/crop-prediction-ai.jpg",
      github: "https://github.com/RohitMane84869/Cropify-main.git",
      demo: "#",
    },
    {
      id: 4,
      title: "Medicinal Plant Identification (AI + Deep Learning)",
      description:
        "AI-powered system that identifies medicinal plants from images using EfficientNet Transfer Learning and CNNs. Designed for students, researchers, and farmers with high accuracy plant species recognition.",
      detailedDescription: "This deep learning system leverages EfficientNet architecture for state-of-the-art plant classification. The model uses transfer learning from ImageNet pre-trained weights, fine-tuned on a curated dataset of medicinal plants. Advanced data augmentation techniques including rotation, scaling, and color jittering improve model generalization. The CNN architecture incorporates attention mechanisms to focus on discriminative plant features like leaf patterns, flower structures, and bark textures. OpenCV handles image preprocessing including noise reduction, contrast enhancement, and standardization. The system achieves 97% accuracy across 200+ medicinal plant species and includes a comprehensive database of plant properties, traditional uses, and scientific classifications.",
      technologies: ["Python", "TensorFlow", "EfficientNet", "OpenCV", "Keras"],
      rating: 4.7,
      reviews: 21,
      image: "/project-plant-classification.jpg",
      github: "https://github.com/RohitMane84869/Medicinal-Plant-Identification.git",
      demo: "#",
    },
    {
      id: 5,
      title: "CareVision – AI Healthcare Assistant",
      description:
        "An AI-powered healthcare assistant that analyzes symptoms, answers medical queries, and provides quick health guidance using NLP. Includes a clean web interface for easy interaction.",
      detailedDescription: "CareVision implements advanced Natural Language Processing to understand and respond to healthcare queries. The system uses transformer-based models for intent recognition and entity extraction from user symptoms. Named Entity Recognition (NER) identifies medical conditions, symptoms, and body parts from natural language input. The knowledge base integrates medical databases and clinical guidelines to provide evidence-based responses. Machine learning algorithms analyze symptom patterns to suggest potential conditions while emphasizing the importance of professional medical consultation. The web interface features conversational AI with context awareness, symptom tracking over time, and integration with telemedicine platforms.",
      technologies: ["Python", "NLP", "HTML", "CSS", "JavaScript"],
      rating: 4.8,
      reviews: 19,
      image: "/project-carevision.jpg",
      github: "https://github.com/RohitMane84869/CareVision.ai.git",
      demo: "#",
    },
    {
      id: 6,
      title: "University Management App",
      description:
        "A student–teacher platform to manage attendance, marks, class schedules, and personalized dashboards with seamless data flow and real-time updates.",
      detailedDescription: "This comprehensive university management platform implements a microservices architecture for scalability and maintainability. The frontend uses responsive HTML5, CSS3, and vanilla JavaScript for cross-platform compatibility. Python backend services handle business logic, while Node.js manages real-time communications through WebSocket connections. The system features automated attendance tracking using QR codes, grade calculation algorithms, timetable optimization using constraint satisfaction problems, and personalized learning analytics. Advanced features include predictive modeling for student performance, automated report generation, parent-teacher communication portals, and integration with learning management systems.",
      technologies: ["HTML", "CSS", "JavaScript", "Python", "Node.js"],
      rating: 4.6,
      reviews: 15,
      image: "/project-university.jpg",
      github: "https://github.com/RohitMane84869/University-College.git",
      demo: "#",
    },
  ]

  const ProjectCard = ({ project }: { project: (typeof projects)[0] }) => (
    <div className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
      {/* Image */}
      <div className="relative h-48 md:h-56 bg-muted overflow-hidden">
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.currentTarget.src = "/placeholder.svg"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed flex-grow">{project.description}</p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
              {tech}
            </span>
          ))}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 pt-2 flex-wrap">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="fill-accent text-accent" />
            ))}
          </div>
          <span className="text-sm font-semibold text-foreground">{project.rating}</span>
          <span className="text-xs text-muted-foreground">({project.reviews})</span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4 border-t border-border">
          <button 
            onClick={() => setSelectedProject(project.id)}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors text-xs md:text-sm"
          >
            Read More
          </button>
          <a 
            href={project.github || "#"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 hover:bg-muted rounded-lg transition-colors" 
            title="View on GitHub"
          >
            <Github size={18} />
          </a>
          <a 
            href={project.demo || "#"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 hover:bg-muted rounded-lg transition-colors" 
            title="Live Demo"
          >
            <ExternalLink size={18} />
          </a>
        </div>
      </div>
    </div>
  )

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground">Featured Projects</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            </div>
          </ScrollReveal>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <ScrollReveal key={project.id} direction="up" delay={idx * 100}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}

            {/* More Projects Coming Soon */}
            <ScrollReveal direction="up" delay={300}>
              <div className="bg-card border-2 border-dashed border-border rounded-xl overflow-hidden hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col items-center justify-center min-h-56 md:min-h-96">
                <Plus size={48} className="text-muted-foreground mb-4" />
                <h3 className="text-lg font-bold text-foreground text-center mb-2 px-4">More Projects Coming</h3>
                <p className="text-muted-foreground text-center text-sm px-4">
                  Constantly working on new exciting projects
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-background border border-border rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    {projects.find(p => p.id === selectedProject)?.title}
                  </h3>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="p-2 hover:bg-muted rounded-lg"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="space-y-4">
                  <img 
                    src={projects.find(p => p.id === selectedProject)?.image} 
                    alt="Project" 
                    className="w-full h-48 object-cover rounded-lg"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />
                  <div className="text-muted-foreground leading-relaxed space-y-4">
                    {projects.find(p => p.id === selectedProject)?.detailedDescription?.split('. ').map((sentence, idx) => (
                      sentence.trim() && (
                        <p key={idx} className="text-sm">
                          • {sentence.trim()}{sentence.includes('.') ? '' : '.'}
                        </p>
                      )
                    )) || (
                      <p className="text-sm">{projects.find(p => p.id === selectedProject)?.description}</p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {projects.find(p => p.id === selectedProject)?.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 pt-4">
                    <a 
                      href={projects.find(p => p.id === selectedProject)?.github || "#"} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg hover:bg-muted/80"
                    >
                      <Github size={16} /> View Code
                    </a>
                    <a 
                      href={projects.find(p => p.id === selectedProject)?.demo || "#"} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-16"></div>
      </div>
    </section>
  )
}
