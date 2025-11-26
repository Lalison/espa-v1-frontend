import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password, rememberMe } = await request.json()

    // Validation
    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 })
    }

    // Mock authentication - Replace with real database query
    // In production, use a real database and hash passwords with bcrypt
    const validEmail = "admin@example.com"
    const validPassword = "password123"

    if (email !== validEmail || password !== validPassword) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    // Create session/token (this is a simplified example)
    const response = NextResponse.json({ message: "Login successful" }, { status: 200 })

    // Set authentication cookie
    response.cookies.set("auth_token", "mock_token_" + Date.now(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: rememberMe ? 30 * 24 * 60 * 60 : 24 * 60 * 60, // 30 days or 24 hours
    })

    return response
  } catch (error) {
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 })
  }
}
