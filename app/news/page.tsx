import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react"

export default function NewsPage() {
  const news = [
    {
      id: 1,
      title: "New Research Center for Artificial Intelligence Opens",
      date: "December 15, 2024",
      category: "Research",
      excerpt:
        "University inaugurates state-of-the-art AI research facility with $15 million in funding from industry partners.",
      image:
        "https://images.unsplash.com/photo-1677442d019cecf8921b4dbe6ce94fb52f5541abbf59fc185d1c03cb0353957e?w=600&h=400&fit=crop",
      featured: true,
    },
    {
      id: 2,
      title: "Student Research Team Wins International Engineering Competition",
      date: "December 8, 2024",
      category: "Achievements",
      excerpt:
        "Our students took first place in the Global Engineering Olympiad, competing against 500+ teams from 50 countries.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      featured: false,
    },
    {
      id: 3,
      title: "University Rankings: Top 10 in Engineering Category",
      date: "November 30, 2024",
      category: "Recognition",
      excerpt:
        "Université Polytechnique de Vontovorona ranked #8 globally in engineering programs by the International Higher Education Ranking.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      featured: false,
    },
    {
      id: 4,
      title: "Sustainability Initiative: Campus Goes Carbon Neutral",
      date: "November 22, 2024",
      category: "Campus",
      excerpt:
        "Through renewable energy investments and conservation efforts, the university achieves carbon-neutral operations.",
      image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&h=400&fit=crop",
      featured: false,
    },
    {
      id: 5,
      title: "New Scholarship Program for Underrepresented Groups",
      date: "November 15, 2024",
      category: "Admissions",
      excerpt:
        "University launches $5M scholarship initiative to increase diversity and support talented students from underrepresented backgrounds.",
      image: "https://images.unsplash.com/photo-1523050854058-7baa50297486?w=600&h=400&fit=crop",
      featured: false,
    },
    {
      id: 6,
      title: "Alumni Startup Reaches $100M Valuation",
      date: "November 8, 2024",
      category: "Alumni",
      excerpt:
        "Founded by engineering graduates in 2020, the innovative startup secures Series B funding and expands globally.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      featured: false,
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: "Open House & Campus Tours",
      date: "January 20, 2025",
      time: "10:00 AM - 3:00 PM",
      location: "Main Campus",
      description: "Explore our state-of-the-art facilities and meet current students and faculty.",
      capacity: "All welcome",
    },
    {
      id: 2,
      title: "Engineering Innovation Summit",
      date: "January 25, 2025",
      time: "9:00 AM - 5:00 PM",
      location: "Convention Center",
      description: "Industry leaders discuss emerging technologies and career opportunities.",
      capacity: "500 attendees",
    },
    {
      id: 3,
      title: "Annual Science Fair & Exhibition",
      date: "February 1, 2025",
      time: "12:00 PM - 6:00 PM",
      location: "University Plaza",
      description: "Students showcase their research projects and innovations across all disciplines.",
      capacity: "Open to public",
    },
    {
      id: 4,
      title: "Admissions Information Session",
      date: "February 8, 2025",
      time: "2:00 PM - 4:00 PM",
      location: "Administration Building",
      description: "Learn about programs, requirements, and financial aid from admissions officers.",
      capacity: "100 seats",
    },
    {
      id: 5,
      title: "International Research Conference",
      date: "February 15-17, 2025",
      time: "All day",
      location: "Grand Auditorium",
      description: "World-class researchers present cutting-edge findings in engineering and science.",
      capacity: "1,000+ attendees",
    },
    {
      id: 6,
      title: "Career Fair 2025",
      date: "March 3, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Student Center",
      description: "Connect with 200+ employers and explore internship and job opportunities.",
      capacity: "All students welcome",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Events</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl">
            Stay updated on the latest news, announcements, and upcoming events at Université Polytechnique de
            Vontovorona.
          </p>
        </div>
      </section>

      {/* Featured News */}
      {news
        .filter((n) => n.featured)
        .map((article) => (
          <section key={article.id} className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="text-accent font-bold text-sm uppercase tracking-wide">{article.category}</span>
                  <h2 className="text-3xl md:text-4xl font-bold my-4">{article.title}</h2>
                  <p className="text-foreground/70 mb-6 leading-relaxed text-lg">{article.excerpt}</p>
                  <div className="flex items-center gap-6 text-sm text-foreground/60 mb-8">
                    <span>{article.date}</span>
                  </div>
                  <button className="bg-accent text-accent-foreground px-8 py-3 rounded-md font-bold hover:opacity-90 transition-opacity flex items-center gap-2">
                    Read Full Story
                    <ArrowRight size={18} />
                  </button>
                </div>

                <div className="rounded-lg overflow-hidden h-80 md:h-96">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        ))}

      {/* Recent News */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Recent News</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {news
              .filter((n) => !n.featured)
              .map((article) => (
                <article
                  key={article.id}
                  className="rounded-lg border border-border bg-background overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-accent uppercase tracking-wide">{article.category}</span>
                      <span className="text-xs text-foreground/50">{article.date}</span>
                    </div>

                    <h3 className="text-lg font-bold mb-3 leading-tight group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{article.excerpt}</p>

                    <button className="text-accent text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
                      Read More
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4 text-center">Upcoming Events</h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Join us for engaging events featuring industry experts, research presentations, and networking
            opportunities.
          </p>

          <div className="space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="p-6 rounded-lg border border-border bg-card hover:shadow-lg transition-shadow"
              >
                <div className="grid md:grid-cols-4 gap-6 items-start">
                  <div>
                    <h3 className="text-lg font-bold mb-4">{event.title}</h3>
                    <p className="text-sm text-foreground/70">{event.description}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-accent flex-shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-accent flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                    <span>{event.location}</span>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-4">
                    <div className="flex items-center gap-2 text-sm text-foreground/70">
                      <Users className="w-4 h-4 text-accent" />
                      <span>{event.capacity}</span>
                    </div>
                    <button className="bg-accent text-accent-foreground px-6 py-2 rounded-md font-medium text-sm hover:opacity-90 transition-opacity">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Connected</h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Subscribe to our newsletter for the latest news, events, and announcements.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 mb-6">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-md bg-primary-foreground/10 text-primary-foreground placeholder-primary-foreground/50 border border-primary-foreground/30 focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="bg-accent text-accent-foreground px-8 py-3 rounded-md font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>

          <p className="text-sm text-primary-foreground/70">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
