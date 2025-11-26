"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X, Search } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [showResults, setShowResults] = useState(false)

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Université", href: "/universite" },
    { label: "Programs", href: "/programs" },
    { label: "Faculty", href: "/faculty" },
    { label: "Admissions", href: "/admissions" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ]

  const handleSearch = async (query: string) => {
    setSearchQuery(query)

    if (query.length < 2) {
      setSearchResults([])
      setShowResults(false)
      return
    }

    try {
      const [newsRes, eventsRes] = await Promise.all([fetch(`/api/news`), fetch(`/api/events`)])

      const newsData = await newsRes.json()
      const eventsData = await eventsRes.json()

      const filteredNews = newsData.filter(
        (item: any) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.content.toLowerCase().includes(query.toLowerCase()),
      )

      const filteredEvents = eventsData.filter(
        (item: any) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()),
      )

      setSearchResults([
        ...filteredNews.map((item: any) => ({ ...item, type: "news" })),
        ...filteredEvents.map((item: any) => ({ ...item, type: "event" })),
      ])
      setShowResults(true)
    } catch (error) {
      console.error("Search error:", error)
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/espa-logo.png" alt="ESPA Logo" width={48} height={48} className="w-12 h-12" />
            <span className="font-bold text-lg hidden sm:inline">ESPA</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center gap-3 relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="px-4 py-2 rounded-lg bg-primary-foreground/10 text-primary-foreground placeholder-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent w-48"
              />
              <Search className="absolute right-3 top-2.5 w-5 h-5 text-primary-foreground/50 pointer-events-none" />

              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full right-0 mt-2 w-96 bg-background text-foreground rounded-lg shadow-lg border border-border max-h-96 overflow-y-auto">
                  {searchResults.slice(0, 5).map((item) => (
                    <Link
                      key={item.id}
                      href={item.type === "news" ? "/news" : "/news"}
                      className="block p-4 hover:bg-muted/50 border-b border-border last:border-0"
                      onClick={() => setShowResults(false)}
                    >
                      <h4 className="font-medium text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground">{item.type === "news" ? "News Article" : "Event"}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/login" className="text-accent hover:opacity-80 transition-opacity font-medium">
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2 text-sm font-medium hover:bg-primary-foreground/10 rounded-md transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Search Bar - Mobile */}
            <div className="px-4 py-2 relative">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-primary-foreground/10 text-primary-foreground placeholder-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Search className="absolute right-8 top-3.5 w-5 h-5 text-primary-foreground/50 pointer-events-none" />
            </div>

            <Link
              href="/login"
              className="block px-4 py-2 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
