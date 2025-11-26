import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Award, FileText, Users, Microscope } from "lucide-react"

export default function FacultyPage() {
  const faculty = [
    {
      id: 1,
      name: "Dr. Jean-Claude Rousseau",
      title: "Professor of Civil Engineering",
      department: "Engineering",
      specialization: "Structural Design & Earthquake Engineering",
      research: "Advanced materials for sustainable infrastructure",
      publications: 45,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      id: 2,
      name: "Dr. Marie Laurent",
      title: "Associate Professor of Computer Science",
      department: "Technology",
      specialization: "Machine Learning & AI",
      research: "Neural networks for climate prediction",
      publications: 38,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      id: 3,
      name: "Dr. Pierre Marchand",
      title: "Professor of Mechanical Engineering",
      department: "Engineering",
      specialization: "Thermodynamics & Energy Systems",
      research: "Renewable energy optimization",
      publications: 52,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
    {
      id: 4,
      name: "Dr. Sophie Dubois",
      title: "Assistant Professor of Physics",
      department: "Science",
      specialization: "Quantum Mechanics & Materials Science",
      research: "Novel superconductor materials",
      publications: 28,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      id: 5,
      name: "Dr. Antoine Leblanc",
      title: "Professor of Architecture",
      department: "Design",
      specialization: "Sustainable Urban Planning",
      research: "Green building innovations",
      publications: 41,
      image: "https://images.unsplash.com/photo-1507995957a7-f3a2f30f3fbb?w=400&h=400&fit=crop",
    },
    {
      id: 6,
      name: "Dr. Catherine Moreau",
      title: "Associate Professor of Chemistry",
      department: "Science",
      specialization: "Organic Synthesis & Catalysis",
      research: "Green chemistry applications",
      publications: 35,
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop",
    },
  ]

  const researchAreas = [
    {
      title: "Advanced Materials",
      description:
        "Developing next-generation materials for aerospace, renewable energy, and nanotechnology applications.",
      projects: 12,
    },
    {
      title: "Artificial Intelligence",
      description: "Cutting-edge AI research including machine learning, robotics, and autonomous systems.",
      projects: 8,
    },
    {
      title: "Sustainable Energy",
      description: "Research in renewable energy systems, energy efficiency, and environmental sustainability.",
      projects: 15,
    },
    {
      title: "Biotechnology",
      description: "Innovative biomedical research and pharmaceutical applications development.",
      projects: 10,
    },
    {
      title: "Urban Innovation",
      description: "Smart city design, sustainable architecture, and urban infrastructure development.",
      projects: 7,
    },
    {
      title: "Cyber Security",
      description: "Advanced research in cybersecurity, network protection, and data privacy.",
      projects: 6,
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Faculty & Research</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl">
            Meet our distinguished faculty members and explore our groundbreaking research initiatives.
          </p>
        </div>
      </section>

      {/* Research Overview */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-center">Research Excellence</h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Our faculty conducts groundbreaking research across multiple disciplines, contributing to innovation and
            scientific advancement.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchAreas.map((area, i) => (
              <div
                key={i}
                className="p-6 rounded-lg bg-background border border-border hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-bold mb-3 text-primary flex items-center gap-2">
                  <Microscope className="w-5 h-5 text-accent" />
                  {area.title}
                </h3>
                <p className="text-sm text-foreground/70 mb-4 leading-relaxed">{area.description}</p>
                <div className="text-sm font-medium text-accent">{area.projects} Active Projects</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Members */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-center">Distinguished Faculty</h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Our faculty includes leading researchers, published scholars, and industry experts committed to academic
            excellence.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map((member) => (
              <div
                key={member.id}
                className="rounded-lg border border-border bg-card overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-gradient-to-b from-primary to-primary/50 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-accent flex items-center justify-center text-2xl font-bold text-primary">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-sm text-accent font-medium mb-1">{member.title}</p>
                  <p className="text-xs text-foreground/60 mb-4">{member.department} Department</p>

                  <div className="space-y-3 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs font-medium text-foreground/70">Specialization</p>
                      <p className="text-sm text-foreground/90">{member.specialization}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-foreground/70">Research Focus</p>
                      <p className="text-sm text-foreground/90">{member.research}</p>
                    </div>
                    <div className="flex items-center gap-2 pt-3 border-t border-border">
                      <FileText className="w-4 h-4 text-accent" />
                      <span className="text-sm text-foreground/70">{member.publications} Publications</span>
                    </div>
                  </div>

                  <button className="w-full mt-4 border border-primary text-primary py-2 rounded-md font-medium hover:bg-primary/5 transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Statistics */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-16 text-center">Research Impact</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "500+", label: "Research Projects", icon: Microscope },
              { number: "1,200+", label: "Published Papers", icon: FileText },
              { number: "$50M+", label: "Annual Funding", icon: Award },
              { number: "75+", label: "Industry Partnerships", icon: Users },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <div key={i} className="p-6 rounded-lg bg-background border border-border text-center">
                  <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-foreground/70 font-medium">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Collaborate with Our Faculty</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Interested in research partnerships or academic collaboration? Contact our research office today.
          </p>
          <button className="bg-accent text-accent-foreground px-8 py-4 rounded-md font-bold hover:opacity-90 transition-opacity">
            Get in Touch
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
