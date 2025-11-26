import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Clock, Users, BookOpen, Award } from "lucide-react"

export default function ProgramsPage() {
  const programs = [
    {
      id: 1,
      name: "Civil Engineering",
      description:
        "Design and construct the infrastructure of tomorrow. Study structural analysis, transportation, and environmental engineering.",
      duration: "4 Years",
      students: "450+",
      level: "Undergraduate",
      courses: 12,
    },
    {
      id: 2,
      name: "Mechanical Engineering",
      description:
        "Master the principles of mechanics and thermal systems. Focus on design, manufacturing, and renewable energy.",
      duration: "4 Years",
      students: "380+",
      level: "Undergraduate",
      courses: 11,
    },
    {
      id: 3,
      name: "Electrical Engineering",
      description:
        "Explore power systems, electronics, and signal processing. Prepare for careers in energy and telecommunications.",
      duration: "4 Years",
      students: "420+",
      level: "Undergraduate",
      courses: 13,
    },
    {
      id: 4,
      name: "Computer Science",
      description:
        "Build expertise in software development, AI, and cybersecurity. Learn cutting-edge technologies and algorithms.",
      duration: "4 Years",
      students: "520+",
      level: "Undergraduate",
      courses: 14,
    },
    {
      id: 5,
      name: "Architecture",
      description:
        "Design spaces that inspire and function. Study sustainable design, urban planning, and digital architecture.",
      duration: "5 Years",
      students: "280+",
      level: "Undergraduate",
      courses: 15,
    },
    {
      id: 6,
      name: "Chemical Engineering",
      description:
        "Transform raw materials into products. Learn process design, environmental management, and pharmaceutical engineering.",
      duration: "4 Years",
      students: "310+",
      level: "Undergraduate",
      courses: 11,
    },
  ]

  const departments = [
    { name: "Engineering", programs: 6, faculty: 85 },
    { name: "Science & Mathematics", programs: 5, faculty: 60 },
    { name: "Technology & Innovation", programs: 4, faculty: 55 },
    { name: "Research & Development", programs: 3, faculty: 45 },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Programs</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl">
            Discover our comprehensive range of undergraduate and graduate programs designed to develop leaders in
            engineering and technology.
          </p>
        </div>
      </section>

      {/* Departments Overview */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-center">Our Departments</h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Organized into four main departments, each offering rigorous academic training and research opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept) => (
              <div
                key={dept.name}
                className="p-8 rounded-lg bg-background border border-border hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-bold mb-4 text-primary">{dept.name}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent" />
                    <span className="text-sm text-foreground/70">{dept.programs} Programs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-accent" />
                    <span className="text-sm text-foreground/70">{dept.faculty} Faculty</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-16 text-center">Featured Programs</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div
                key={program.id}
                className="rounded-lg border border-border bg-card hover:shadow-xl transition-shadow overflow-hidden flex flex-col"
              >
                <div className="bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
                  <h3 className="text-2xl font-bold">{program.name}</h3>
                  <p className="text-sm text-primary-foreground/80 mt-2">{program.level}</p>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-foreground/70 mb-6 leading-relaxed flex-1">{program.description}</p>

                  <div className="space-y-3 mb-6 pt-6 border-t border-border">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-accent" />
                      <span className="text-sm">{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-accent" />
                      <span className="text-sm">{program.students} Students</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-accent" />
                      <span className="text-sm">{program.courses} Core Courses</span>
                    </div>
                  </div>

                  <button className="w-full bg-accent text-accent-foreground py-2 rounded-md font-medium hover:opacity-90 transition-opacity">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Requirements */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Admission Requirements</h2>

          <div className="space-y-6">
            {[
              {
                title: "Academic Excellence",
                items: [
                  "High school diploma or equivalent",
                  "Minimum GPA of 3.0",
                  "Strong performance in mathematics and sciences",
                ],
              },
              {
                title: "Standardized Tests",
                items: [
                  "SAT/ACT scores (international equivalents accepted)",
                  "English language proficiency test for international students",
                  "Subject-specific entrance exams for select programs",
                ],
              },
              {
                title: "Application Materials",
                items: [
                  "Completed application form",
                  "Statement of purpose",
                  "Letters of recommendation (2-3)",
                  "Portfolio (for Architecture and Design programs)",
                ],
              },
            ].map((section, i) => (
              <div key={i} className="p-6 rounded-lg bg-background border border-border">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-accent" />
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.items.map((item, j) => (
                    <li key={j} className="text-foreground/70 flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in Our Programs?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Start your application today and join our community of innovative thinkers and leaders.
          </p>
          <button className="bg-accent text-accent-foreground px-8 py-4 rounded-md font-bold hover:opacity-90 transition-opacity">
            Apply Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
