import { db } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const news = db.news.getAll()
    return NextResponse.json(news)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, image, publishedDate, createdBy } = body

    if (!title || !content || !publishedDate || !createdBy) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const article = db.news.create({
      title,
      content,
      image,
      publishedDate: new Date(publishedDate),
      createdBy,
    })
    return NextResponse.json(article, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create news" }, { status: 500 })
  }
}
