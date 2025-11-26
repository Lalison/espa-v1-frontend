import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth_token")

    if (!token) {
      return NextResponse.json({ message: "Not authenticated" }, { status: 401 })
    }

    // Mock user data - Replace with real database query
    const user = {
      id: "1",
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
    }

    return NextResponse.json({ user })
  } catch (error) {
    return NextResponse.json({ message: "An error occurred" }, { status: 500 })
  }
}
