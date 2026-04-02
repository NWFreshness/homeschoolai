import { NextRequest, NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

// GET /api/lessons - Get lessons for a child
export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const childId = searchParams.get("childId")
    const date = searchParams.get("date")

    // Verify child belongs to user
    if (childId) {
      const child = await prisma.child.findFirst({
        where: { id: childId, parentId: session.user.id },
      })

      if (!child) {
        return NextResponse.json({ error: "Child not found" }, { status: 404 })
      }
    }

    const where: Record<string, unknown> = {}
    if (childId) where.childId = childId
    if (date) {
      const startDate = new Date(date)
      startDate.setHours(0, 0, 0, 0)
      const endDate = new Date(date)
      endDate.setHours(23, 59, 59, 999)
      where.scheduledDate = { gte: startDate, lte: endDate }
    }

    const lessons = await prisma.lesson.findMany({
      where,
      include: {
        child: true,
        subject: true,
      },
      orderBy: [{ scheduledDate: "asc" }, { scheduledTime: "asc" }],
    })

    return NextResponse.json(lessons)
  } catch (error) {
    console.error("Error fetching lessons:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// POST /api/lessons - Create a new lesson
export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const {
      childId,
      subjectId,
      title,
      description,
      objectives,
      instructions,
      materials,
      durationMinutes,
      scheduledDate,
      scheduledTime,
    } = body

    // Verify child belongs to user
    const child = await prisma.child.findFirst({
      where: { id: childId, parentId: session.user.id },
    })

    if (!child) {
      return NextResponse.json({ error: "Child not found" }, { status: 404 })
    }

    const lesson = await prisma.lesson.create({
      data: {
        childId,
        subjectId,
        title,
        description,
        objectives: objectives || [],
        instructions,
        materials: materials || [],
        durationMinutes: parseInt(durationMinutes) || 60,
        scheduledDate: new Date(scheduledDate),
        scheduledTime,
      },
      include: {
        child: true,
        subject: true,
      },
    })

    return NextResponse.json(lesson, { status: 201 })
  } catch (error) {
    console.error("Error creating lesson:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

// PATCH /api/lessons - Update lesson status
export async function PATCH(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { lessonId, status } = body

    // Verify lesson belongs to user's child
    const lesson = await prisma.lesson.findFirst({
      where: {
        id: lessonId,
        child: { parentId: session.user.id },
      },
    })

    if (!lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 })
    }

    const updated = await prisma.lesson.update({
      where: { id: lessonId },
      data: { status },
      include: { child: true, subject: true },
    })

    // If marking complete, create progress record
    if (status === "COMPLETED") {
      await prisma.progress.create({
        data: {
          childId: lesson.childId,
          subjectId: lesson.subjectId,
          lessonId: lesson.id,
        },
      })
    }

    return NextResponse.json(updated)
  } catch (error) {
    console.error("Error updating lesson:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
