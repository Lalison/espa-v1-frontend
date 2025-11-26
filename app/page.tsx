import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, BookOpen, Users, Lightbulb, Award } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 -left-32 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Excellence in Engineering & Innovation
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
                Université Polytechnique de Vontovorona is committed to shaping the future through rigorous academic
                programs, groundbreaking research, and exceptional faculty.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-accent text-accent-foreground px-8 py-4 rounded-md font-bold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2">
                  Explore Programs
                  <ArrowRight size={20} />
                </button>
                <button className="border-2 border-accent text-accent px-8 py-4 rounded-md font-bold hover:bg-accent/10 transition-colors">
                  Learn More
                </button>
              </div>
            </div>

            {/* Hero Image Placeholder */}
            <div className="hidden md:block">
              <div className="bg-primary-foreground/10 rounded-lg h-96 flex items-center justify-center">
                <img
                  src="/modern-university-campus-students.png"
                  alt="University campus"
                  className="rounded-lg w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "25+", label: "Academic Programs" },
              { number: "8,000+", label: "Students" },
              { number: "500+", label: "Faculty Members" },
              { number: "50+", label: "Research Centers" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-lg bg-background shadow-sm">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.number}</div>
                <div className="text-foreground/70 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Why Choose Our University?</h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            We combine rigorous academic excellence with practical innovation to prepare students for tomorrow's
            challenges.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: BookOpen,
                title: "World-Class Education",
                description:
                  "Our comprehensive programs are designed by leading experts in their fields with a focus on practical application and research.",
              },
              {
                icon: Lightbulb,
                title: "Innovation & Research",
                description:
                  "State-of-the-art laboratories and research centers enabling groundbreaking discoveries in engineering and technology.",
              },
              {
                icon: Users,
                title: "Expert Faculty",
                description:
                  "Learn from renowned professors with decades of industry experience and published research credentials.",
              },
              {
                icon: Award,
                title: "Global Recognition",
                description:
                  "Our degrees are recognized worldwide, opening doors to international opportunities and career advancement.",
              },
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <div key={i} className="p-8 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow">
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Our Programs</h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Explore our diverse range of programs spanning engineering, technology, and applied sciences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { name: "Engineering", courses: "12+ courses", icon: "⚙️" },
              { name: "Computer Science", courses: "8+ courses", icon: "💻" },
              { name: "Architecture", courses: "6+ courses", icon: "🏗️" },
              { name: "Physics", courses: "7+ courses", icon: "🔬" },
              { name: "Chemistry", courses: "6+ courses", icon: "⚗️" },
              { name: "Mathematics", courses: "5+ courses", icon: "📐" },
            ].map((program) => (
              <div
                key={program.name}
                className="p-6 rounded-lg bg-background border border-border hover:border-accent transition-colors cursor-pointer"
              >
                <div className="text-4xl mb-4">{program.icon}</div>
                <h3 className="text-lg font-bold mb-2">{program.name}</h3>
                <p className="text-sm text-foreground/70">{program.courses}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/programs">
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-md font-bold hover:opacity-90 transition-opacity">
                View All Programs
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Join thousands of students who have transformed their futures at Université Polytechnique de Vontovorona.
          </p>
          <button className="bg-accent text-accent-foreground px-8 py-4 rounded-md font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-2">
            Apply Now
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
