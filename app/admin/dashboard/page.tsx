"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { BarChart3, BookOpen, Calendar, LogOut, Settings, Users } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: "admin" | "user"
}

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check authentication and fetch user info
    const checkAuth = async () => {
      try {
        const response = await fetch("/api/auth/me")
        if (!response.ok) {
          window.location.href = "/admin/login"
          return
        }
        const data = await response.json()
        setUser(data.user)
      } catch (err) {
        window.location.href = "/admin/login"
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    window.location.href = "/"
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-primary-foreground/80 text-sm">Welcome, {user?.name}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-destructive hover:bg-destructive/90 text-destructive-foreground px-4 py-2 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-border">
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "overview"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <BarChart3 size={18} />
            Overview
          </button>
          <button
            onClick={() => setActiveTab("news")}
            className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "news"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <BookOpen size={18} />
            News & Articles
          </button>
          <button
            onClick={() => setActiveTab("events")}
            className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === "events"
                ? "border-accent text-accent"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Calendar size={18} />
            Events
          </button>
          {user?.role === "admin" && (
            <button
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === "users"
                  ? "border-accent text-accent"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Users size={18} />
              Users
            </button>
          )}
          {user?.role === "admin" && (
            <button
              onClick={() => setActiveTab("settings")}
              className={`flex items-center gap-2 px-4 py-3 font-medium border-b-2 transition-colors ${
                activeTab === "settings"
                  ? "border-accent text-accent"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <Settings size={18} />
              Settings
            </button>
          )}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-muted-foreground text-sm font-medium mb-2">Total News</h3>
              <p className="text-3xl font-bold text-accent">0</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Events</h3>
              <p className="text-3xl font-bold text-accent">0</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-muted-foreground text-sm font-medium mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-accent">0</p>
            </div>
          </div>
        )}

        {/* News Tab */}
        {activeTab === "news" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-foreground">Manage News & Articles</h2>
              <Link
                href="/admin/news/create"
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                Create New
              </Link>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">No news articles yet. Create your first article to get started.</p>
            </div>
          </div>
        )}

        {/* Events Tab */}
        {activeTab === "events" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-foreground">Manage Events</h2>
              <Link
                href="/admin/events/create"
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                Create Event
              </Link>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 text-center">
              <p className="text-muted-foreground">No events yet. Create your first event to get started.</p>
            </div>
          </div>
        )}

        {/* Users Tab (Admin Only) */}
        {activeTab === "users" && user?.role === "admin" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-foreground">Manage Users</h2>
              <Link
                href="/admin/users/create"
                className="bg-accent text-accent-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium"
              >
                Create User
              </Link>
            </div>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted border-b border-border">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-medium">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-medium">Role</th>
                      <th className="px-6 py-4 text-left text-sm font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-muted/50">
                      <td className="px-6 py-4">Admin User</td>
                      <td className="px-6 py-4">admin@espa.mg</td>
                      <td className="px-6 py-4">
                        <span className="bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                          Admin
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button className="text-destructive hover:text-destructive/80 transition-colors font-medium">
                          Delete
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab (Admin Only) */}
        {activeTab === "settings" && user?.role === "admin" && (
          <div>
            <h2 className="text-xl font-bold text-foreground mb-6">System Settings</h2>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground">Settings management coming soon...</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
