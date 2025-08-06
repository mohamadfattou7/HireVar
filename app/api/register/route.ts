import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/mongodb"
import { sendConfirmationEmail } from "@/lib/nodemailer"

export async function POST(req: Request) {
  try {
    const { name, email } = await req.json()

    if (!name || !email) {
      return NextResponse.json({ message: "Name and email are required." }, { status: 400 })
    }

    const db = await getDatabase()
    const existing = await db.collection("signups").findOne({ email })

    if (existing) {
      return NextResponse.json({ message: "This email is already registered." }, { status: 409 })
    }

    await db.collection("signups").insertOne({ name, email, createdAt: new Date() })
    await sendConfirmationEmail(name, email)

    return NextResponse.json({ message: "Registration successful!" }, { status: 200 })
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ message: "Server error." }, { status: 500 })
  }
}
