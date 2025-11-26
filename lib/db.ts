// Simple in-memory database for demonstration
// In production, replace with a real database like Supabase or Neon

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: "admin" | "user"
  createdAt: Date
}

export interface Event {
  id: string
  title: string
  description: string
  startDate: Date
  endDate: Date
  image?: string
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface News {
  id: string
  title: string
  content: string
  image?: string
  publishedDate: Date
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

// In-memory storage (replace with database)
let users: User[] = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@espa.mg",
    password: "admin123", // In production, use bcrypt
    role: "admin",
    createdAt: new Date(),
  },
]

let events: Event[] = []
let news: News[] = []

// User operations
export const db = {
  users: {
    findByEmail: (email: string) => users.find((u) => u.email === email),
    create: (user: Omit<User, "id" | "createdAt">) => {
      const newUser = { ...user, id: Date.now().toString(), createdAt: new Date() }
      users.push(newUser)
      return newUser
    },
    getAll: () => users,
    delete: (id: string) => {
      users = users.filter((u) => u.id !== id)
    },
  },
  events: {
    getAll: () => events,
    getById: (id: string) => events.find((e) => e.id === id),
    create: (event: Omit<Event, "id" | "createdAt" | "updatedAt">) => {
      const newEvent = {
        ...event,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      events.push(newEvent)
      return newEvent
    },
    update: (id: string, event: Partial<Event>) => {
      const index = events.findIndex((e) => e.id === id)
      if (index !== -1) {
        events[index] = { ...events[index], ...event, updatedAt: new Date() }
        return events[index]
      }
    },
    delete: (id: string) => {
      events = events.filter((e) => e.id !== id)
    },
  },
  news: {
    getAll: () => news,
    getById: (id: string) => news.find((n) => n.id === id),
    create: (article: Omit<News, "id" | "createdAt" | "updatedAt">) => {
      const newNews = {
        ...article,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      news.push(newNews)
      return newNews
    },
    update: (id: string, article: Partial<News>) => {
      const index = news.findIndex((n) => n.id === id)
      if (index !== -1) {
        news[index] = { ...news[index], ...article, updatedAt: new Date() }
        return news[index]
      }
    },
    delete: (id: string) => {
      news = news.filter((n) => n.id !== id)
    },
  },
}
