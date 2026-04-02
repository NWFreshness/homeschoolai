import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET /api/children - Get all children for the current user
export async function GET() {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const children = await prisma.child.findMany({
      where: { parentId: session.user.id },
      include: {
        enrollments: {
          include: { subject: true },
        },
        _count: {
          select: { lessons: true },
        },
      },
      orderBy: { createdAt: "asc" },
    })

    return NextResponse.json(children)
  } catch (error) {
    console.error("Error fetching children:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// POST /api/children - Create a new child
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { name, age, grade } = body

    if (!name || !age || !grade) {
      return NextResponse.json(
        { error: "Name, age, and grade are required" },
        { status: 400 }
      )
    }

    const child = await prisma.child.create({
      data: {
        parentId: session.user.id,
        name,
        age: parseInt(age),
        grade,
      },
    })

    return NextResponse.json(child, { status: 201 })
  } catch (error) {
    console.error("Error creating child:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
