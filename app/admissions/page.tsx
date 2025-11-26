import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CheckCircle, DollarSign, ArrowRight } from "lucide-react"

export default function AdmissionsPage() {
  const timeline = [
    {
      month: "September",
      event: "Application Portal Opens",
      details: "Begin your application for the next academic year",
    },
    { month: "January", event: "Application Deadline", details: "Standard admission deadline for most programs" },
    { month: "March", event: "Decision Notifications", details: "Admission decisions sent to applicants" },
    { month: "May", event: "Deposit Deadline", details: "Confirm your enrollment with the deposit" },
    { month: "August", event: "Orientation Week", details: "Welcome new students to campus" },
    { month: "September", event: "Academic Year Begins", details: "Classes commence for Fall semester" },
  ]

  const requirements = [
    {
      category: "Academic Credentials",
      items: [
        "High school diploma or equivalent (GED/IB)",
        "Cumulative GPA of 3.0 or higher",
        "Strong performance in mathematics, physics, and chemistry",
        "Advanced Placement (AP) or International Baccalaureate (IB) courses recommended",
      ],
    },
    {
      category: "Standardized Tests",
      items: [
        "SAT score (minimum 1350) or ACT score (minimum 32)",
        "Subject test scores in Math and Science",
        "TOEFL/IELTS for international students (minimum 90 TOEFL / 7.0 IELTS)",
      ],
    },
    {
      category: "Application Materials",
      items: [
        "Completed online application form",
        "Official transcripts from all schools attended",
        "Two letters of recommendation from teachers",
        "Statement of purpose (500 words)",
        "Portfolio (for Architecture and Design programs)",
      ],
    },
    {
      category: "Additional",
      items: [
        "Interview (for selected candidates)",
        "Demonstrated community involvement or extracurricular activities",
        "Essay on academic interests and goals",
      ],
    },
  ]

  const tuition = [
    { category: "Tuition (per year)", domestic: "$12,500", international: "$28,000" },
    { category: "Accommodation (per year)", domestic: "$4,000", international: "$4,000" },
    { category: "Books & Materials (per year)", domestic: "$1,500", international: "$1,500" },
    { category: "Student Fees (per year)", domestic: "$800", international: "$800" },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl">
            Join our community of innovators and leaders. Learn about our application process, requirements, and
            financial aid options.
          </p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "8,000+", label: "Current Students" },
              { number: "25+", label: "Programs Offered" },
              { number: "92%", label: "Graduation Rate" },
              { number: "89%", label: "Job Placement Rate" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-primary">{stat.number}</div>
                <div className="text-sm text-foreground/70 font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-center">Application Timeline</h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Plan your application journey with our comprehensive admissions timeline.
          </p>

          <div className="space-y-4">
            {timeline.map((item, i) => (
              <div key={i} className="flex gap-4 md:gap-8">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  {i < timeline.length - 1 && <div className="w-1 h-16 bg-border mt-2"></div>}
                </div>

                <div className="pb-8 md:pb-4">
                  <h3 className="text-lg font-bold text-primary">{item.month}</h3>
                  <p className="font-semibold text-foreground mb-1">{item.event}</p>
                  <p className="text-sm text-foreground/70">{item.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-16 text-center">Admission Requirements</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {requirements.map((req, i) => (
              <div key={i} className="p-6 rounded-lg bg-background border border-border">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-primary">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  {req.category}
                </h3>
                <ul className="space-y-3">
                  {req.items.map((item, j) => (
                    <li key={j} className="text-sm text-foreground/70 flex items-start gap-3">
                      <span className="text-accent font-bold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Information */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-center">Tuition & Costs</h2>
          <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
            Transparent pricing for domestic and international students. Financial aid packages are available.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="p-4 text-left font-bold">Category</th>
                  <th className="p-4 text-left font-bold">Domestic</th>
                  <th className="p-4 text-left font-bold">International</th>
                </tr>
              </thead>
              <tbody>
                {tuition.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-muted/50" : "bg-background"}>
                    <td className="p-4 border-b border-border font-medium">{row.category}</td>
                    <td className="p-4 border-b border-border">{row.domestic}</td>
                    <td className="p-4 border-b border-border">{row.international}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 p-6 rounded-lg bg-accent/10 border border-accent">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-accent" />
              Financial Aid & Scholarships
            </h3>
            <p className="text-foreground/70 mb-4 leading-relaxed">
              We offer comprehensive financial aid packages including scholarships, grants, and student loans to help
              qualified students afford their education.
            </p>
            <button className="text-accent font-bold flex items-center gap-2 hover:gap-3 transition-all">
              Learn About Financial Aid
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Steps to Apply */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-16 text-center">How to Apply</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Create Account",
                description: "Set up your account on our application portal",
              },
              {
                step: "2",
                title: "Complete Form",
                description: "Fill out the online application with your information",
              },
              {
                step: "3",
                title: "Submit Documents",
                description: "Upload transcripts, test scores, and recommendations",
              },
              {
                step: "4",
                title: "Track Status",
                description: "Monitor your application progress in real-time",
              },
            ].map((item) => (
              <div key={item.step} className="p-6 rounded-lg bg-background border border-border text-center">
                <div className="w-12 h-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Have Questions?</h2>

          <div className="space-y-4 mb-12">
            {[
              {
                q: "What is the application fee?",
                a: "The application fee is $75 USD for all applicants. Fee waivers are available for eligible students.",
              },
              {
                q: "When can I expect an admission decision?",
                a: "Decisions are typically sent within 4-6 weeks of the deadline. Early applications may receive decisions sooner.",
              },
              {
                q: "Do you accept late applications?",
                a: "Late applications are reviewed on a rolling basis subject to space availability in programs.",
              },
              {
                q: "What support is available for international students?",
                a: "We offer visa assistance, housing support, cultural orientation, and dedicated international student advisors.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="p-6 rounded-lg border border-border bg-card cursor-pointer hover:bg-muted/50 transition-colors"
              >
                <summary className="font-bold flex items-center justify-between">
                  {faq.q}
                  <span className="text-accent ml-4">+</span>
                </summary>
                <p className="text-foreground/70 mt-4">{faq.a}</p>
              </details>
            ))}
          </div>

          <div className="bg-primary text-primary-foreground p-8 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Apply?</h3>
            <p className="text-primary-foreground/90 mb-6">Start your journey to academic excellence today.</p>
            <button className="bg-accent text-accent-foreground px-8 py-3 rounded-md font-bold hover:opacity-90 transition-opacity">
              Begin Application
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
