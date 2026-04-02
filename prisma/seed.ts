import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Create subjects
  const subjects = await Promise.all([
    prisma.subject.upsert({
      where: { name: "Math" },
      update: {},
      create: { name: "Math", color: "#4F46E5", icon: "calculator" },
    }),
    prisma.subject.upsert({
      where: { name: "Science" },
      update: {},
      create: { name: "Science", color: "#10B981", icon: "flask-conical" },
    }),
    prisma.subject.upsert({
      where: { name: "English" },
      update: {},
      create: { name: "English", color: "#F59E0B", icon: "pen-tool" },
    }),
    prisma.subject.upsert({
      where: { name: "Reading" },
      update: {},
      create: { name: "Reading", color: "#8B5CF6", icon: "book-open" },
    }),
    prisma.subject.upsert({
      where: { name: "Art" },
      update: {},
      create: { name: "Art", color: "#EC4899", icon: "palette" },
    }),
  ])
  console.log("✅ Created subjects")

  // Create demo user
  const passwordHash = await bcrypt.hash("demo123", 12)
  const user = await prisma.user.upsert({
    where: { email: "demo@homeschoolai.com" },
    update: {},
    create: {
      email: "demo@homeschoolai.com",
      passwordHash,
      name: "Demo User",
      profile: {
        create: {
          name: "Demo User",
          bio: "Homeschooling parent",
        },
      },
      familySettings: {
        create: {
          schoolDaysPerWeek: 5,
          schoolHoursPerDay: 4,
          preferredStartTime: "09:00",
        },
      },
    },
  })
  console.log("✅ Created demo user: demo@homeschoolai.com / demo123")

  // Create children
  const emma = await prisma.child.upsert({
    where: { id: "emma-johnson" },
    update: {},
    create: {
      id: "emma-johnson",
      parentId: user.id,
      name: "Emma",
      age: 10,
      grade: "Grade 5",
    },
  })

  const liam = await prisma.child.upsert({
    where: { id: "liam-johnson" },
    update: {},
    create: {
      id: "liam-johnson",
      parentId: user.id,
      name: "Liam",
      age: 7,
      grade: "Grade 2",
    },
  })
  console.log("✅ Created children: Emma (10), Liam (7)")

  // Enroll children in subjects
  for (const subject of subjects) {
    await prisma.enrollment.upsert({
      where: {
        childId_subjectId: { childId: emma.id, subjectId: subject.id },
      },
      update: {},
      create: { childId: emma.id, subjectId: subject.id },
    })
    await prisma.enrollment.upsert({
      where: {
        childId_subjectId: { childId: liam.id, subjectId: subject.id },
      },
      update: {},
      create: { childId: liam.id, subjectId: subject.id },
    })
  }
  console.log("✅ Enrolled children in subjects")

  // Get subject IDs
  const mathId = subjects.find((s) => s.name === "Math")!.id
  const scienceId = subjects.find((s) => s.name === "Science")!.id
  const englishId = subjects.find((s) => s.name === "English")!.id
  const readingId = subjects.find((s) => s.name === "Reading")!.id
  const artId = subjects.find((s) => s.name === "Art")!.id

  // Create today's lessons for Emma
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  await prisma.lesson.upsert({
    where: { id: "emma-math-fractions" },
    update: {},
    create: {
      id: "emma-math-fractions",
      childId: emma.id,
      subjectId: mathId,
      title: "Fractions",
      description: "Introduction to fractions and comparing simple fractions",
      objectives: [
        "Understand what fractions represent",
        "Identify numerators and denominators",
        "Compare simple fractions",
        "Add fractions with like denominators",
      ],
      instructions: {
        steps: [
          { title: "Introduction to Fractions", description: "Begin with a real-world example using a pizza." },
          { title: "Vocabulary Review", description: "Review key terms: numerator and denominator." },
          { title: "Visual Practice", description: "Use the worksheet to shade in fractions of shapes." },
          { title: "Comparing Fractions", description: "Learn to compare fractions using visual models." },
          { title: "Simple Addition", description: "Practice adding fractions with the same denominator." },
        ],
      },
      materials: ["Worksheet", "Pencil", "Colored pencils"],
      durationMinutes: 60,
      scheduledDate: today,
      scheduledTime: "09:00",
      status: "PENDING",
    },
  })

  await prisma.lesson.upsert({
    where: { id: "emma-science-solar" },
    update: {},
    create: {
      id: "emma-science-solar",
      childId: emma.id,
      subjectId: scienceId,
      title: "Solar System",
      description: "Learn about the planets in our solar system",
      objectives: [
        "Name all eight planets in order from the sun",
        "Understand the relative size of planets",
        "Learn key facts about each planet",
      ],
      instructions: {
        steps: [
          { title: "Solar System Overview", description: "Watch the video to get an overview." },
          { title: "Planet Order Memory Trick", description: "Learn: My Very Excited Mother Just Served Us Nachos" },
          { title: "Planet Research", description: "Color and label each planet." },
        ],
      },
      materials: ["Solar system diagram", "Colored pencils", "Internet access"],
      durationMinutes: 60,
      scheduledDate: today,
      scheduledTime: "10:30",
      status: "PENDING",
    },
  })

  await prisma.lesson.upsert({
    where: { id: "emma-english-writing" },
    update: {},
    create: {
      id: "emma-english-writing",
      childId: emma.id,
      subjectId: englishId,
      title: "Creative Writing",
      description: "Write a short story with a beginning, middle, and end",
      objectives: [
        "Develop a story character with depth",
        "Create a setting that enhances the narrative",
        "Write a beginning, middle, and end",
      ],
      instructions: {
        steps: [
          { title: "Character Building", description: "Choose a main character and decide their traits." },
          { title: "Setting the Scene", description: "Describe where and when your story takes place." },
          { title: "The Hook", description: "Write an opening that grabs the reader's attention." },
        ],
      },
      materials: ["Notebook", "Pencil"],
      durationMinutes: 60,
      scheduledDate: today,
      scheduledTime: "13:00",
      status: "PENDING",
    },
  })

  // Liam's lessons
  await prisma.lesson.upsert({
    where: { id: "liam-reading-phonics" },
    update: {},
    create: {
      id: "liam-reading-phonics",
      childId: liam.id,
      subjectId: readingId,
      title: "Phonics Practice",
      description: "Practice reading words with consonant blends",
      objectives: [
        "Recognize and sound out short vowel words",
        "Practice consonant blends (bl, cl, fl, gl)",
        "Read simple sentences with fluency",
      ],
      instructions: {
        steps: [
          { title: "Warm-Up", description: "Review the alphabet and practice simple sounds." },
          { title: "Flashcard Practice", description: "Go through the phonics flashcards." },
          { title: "Blend Practice", description: "Practice reading words with beginning blends." },
        ],
      },
      materials: ["Phonics flashcards", "Reading worksheet"],
      durationMinutes: 45,
      scheduledDate: today,
      scheduledTime: "09:00",
      status: "PENDING",
    },
  })

  await prisma.lesson.upsert({
    where: { id: "liam-math-addition" },
    update: {},
    create: {
      id: "liam-math-addition",
      childId: liam.id,
      subjectId: mathId,
      title: "Addition Fun",
      description: "Learn to add single-digit numbers",
      objectives: [
        "Add single-digit numbers fluently",
        "Understand the concept of carrying",
        "Solve simple word problems",
      ],
      instructions: {
        steps: [
          { title: "Counting Warm-Up", description: "Count to 100 by 2s, 5s, and 10s." },
          { title: "Using Blocks", description: "Use counting blocks to visualize addition." },
          { title: "Number Bonds", description: "Practice making number bonds to 10." },
        ],
      },
      materials: ["Counting blocks", "Addition worksheet", "Pencil"],
      durationMinutes: 45,
      scheduledDate: today,
      scheduledTime: "10:30",
      status: "PENDING",
    },
  })

  await prisma.lesson.upsert({
    where: { id: "liam-art-painting" },
    update: {},
    create: {
      id: "liam-art-painting",
      childId: liam.id,
      subjectId: artId,
      title: "Finger Painting",
      description: "Explore color mixing with primary colors",
      objectives: [
        "Explore color mixing with primary colors",
        "Practice different finger painting techniques",
        "Create a colorful artwork",
      ],
      instructions: {
        steps: [
          { title: "Color Introduction", description: "Look at the primary colors: red, yellow, and blue." },
          { title: "Mixing Colors", description: "Mix two primary colors to see what new color you make!" },
          { title: "Create Your Art", description: "Paint whatever you like!" },
        ],
      },
      materials: ["Finger paints", "Large paper", "Smock"],
      durationMinutes: 45,
      scheduledDate: today,
      scheduledTime: "13:00",
      status: "PENDING",
    },
  })
  console.log("✅ Created lessons for Emma and Liam")

  // Create sample pods
  const pod1 = await prisma.pod.upsert({
    where: { id: "park-squad-pod" },
    update: {},
    create: {
      id: "park-squad-pod",
      name: "Park Squad",
      description: "Weekly park meetups for group activities",
      location: "Lincoln Park",
      isPublic: true,
    },
  })

  await prisma.podEvent.createMany({
    data: [
      {
        podId: pod1.id,
        title: "Field trip to Science Museum",
        description: "Educational field trip to the natural history museum",
        location: "Science Museum",
        eventDate: new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
      },
      {
        podId: pod1.id,
        title: "Group PE at Lincoln Park",
        description: "Outdoor fitness activities for kids",
        location: "Lincoln Park",
        eventDate: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
      },
    ],
    skipDuplicates: true,
  })

  // Create pod membership for demo user
  await prisma.podMember.upsert({
    where: {
      podId_userId: { podId: pod1.id, userId: user.id },
    },
    update: {},
    create: {
      podId: pod1.id,
      userId: user.id,
      role: "MEMBER",
      canTeach: ["Math", "Reading"],
    },
  })
  console.log("✅ Created pod and events")

  console.log("🎉 Seeding complete!")
  console.log("")
  console.log("Demo credentials:")
  console.log("  Email: demo@homeschoolai.com")
  console.log("  Password: demo123")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
