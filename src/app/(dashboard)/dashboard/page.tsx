"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

// Dummy data for Emma (age 10, grade 5)
const emmaSchedule = [
  { time: "9:00 AM", subject: "Math", topic: "Fractions", durationMinutes: 60, color: "bg-blue-100 text-blue-700" },
  { time: "10:30 AM", subject: "Science", topic: "Solar System", durationMinutes: 60, color: "bg-green-100 text-green-700" },
  { time: "1:00 PM", subject: "English", topic: "Creative Writing", durationMinutes: 45, color: "bg-purple-100 text-purple-700" },
];

// Dummy data for Liam (age 7, grade 2)
const liamSchedule = [
  { time: "9:00 AM", subject: "Reading", topic: "Phonics", durationMinutes: 30, color: "bg-orange-100 text-orange-700" },
  { time: "10:30 AM", subject: "Math", topic: "Addition", durationMinutes: 30, color: "bg-blue-100 text-blue-700" },
  { time: "1:00 PM", subject: "Art", topic: "Finger Painting", durationMinutes: 45, color: "bg-pink-100 text-pink-700" },
];

const lessonContent = {
  Math: {
    objectives: ["Understand basic fractions", "Identify numerator and denominator", "Compare simple fractions"],
    steps: [
      "Start with a visual introduction using pizza slices or chocolate bars",
      "Explain that when we divide something into equal parts, each part is a fraction",
      "Show how the bottom number (denominator) tells us how many parts in total",
      "Show how the top number (numerator) tells us how many parts we have",
      "Practice with worksheet exercises",
    ],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    worksheet: "#",
  },
  Science: {
    objectives: ["Name the planets in order", "Understand the concept of orbits", "Learn interesting facts about each planet"],
    steps: [
      "Begin with a discussion about what students already know about space",
      "Use a visual aid showing the solar system",
      "Go through each planet starting from the sun",
      "Discuss why some planets are called 'gas giants'",
      "Watch the video for more details",
      "Complete the worksheet to reinforce learning",
    ],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    worksheet: "#",
  },
  English: {
    objectives: ["Write a creative story with a beginning, middle, and end", "Use descriptive vocabulary", "Practice proper punctuation"],
    steps: [
      "Brainstorm ideas for a story (characters, setting, problem, solution)",
      "Create an outline with the story structure",
      "Write the introduction - who are the characters and where is the setting?",
      "Write the middle - what problem do the characters face?",
      "Write the ending - how is the problem solved?",
      "Review and edit your work",
    ],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    worksheet: "#",
  },
  Reading: {
    objectives: ["Recognize letter sounds", "Read simple words", "Practice sight words"],
    steps: [
      "Review the phonics sound of the week",
      "Practice blending sounds together",
      "Read a short story together",
      "Identify sight words in the story",
      "Complete the reading worksheet",
    ],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    worksheet: "#",
  },
  Art: {
    objectives: ["Explore color mixing", "Practice fine motor skills", "Express creativity"],
    steps: [
      "Set up the painting station with primary colors",
      "Demonstrate how to mix colors to create new ones",
      "Show different painting techniques (finger painting, brush strokes)",
      "Let the child create their masterpiece",
      "Discuss the colors and shapes they used",
    ],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    worksheet: "#",
  },
};

const weeklyData = {
  mon: { Emma: ["Math", "Science", "English"], Liam: ["Reading", "Math", "Art"] },
  tue: { Emma: ["History", "Math", "PE"], Liam: ["Reading", "Math", "Crafts"] },
  wed: { Emma: ["Science", "Art", "Math"], Liam: ["Math", "Reading", "Music"] },
  thu: { Emma: ["English", "History", "Science"], Liam: ["Reading", "Art", "Math"] },
  fri: { Emma: ["Math", "PE", "Science"], Liam: ["Math", "Reading", "Playtime"] },
};

const podFamilies = [
  { name: "The Martins", distance: "0.8 miles", teaches: ["Piano", "Spanish"], kids: "2 kids (ages 8, 11)" },
  { name: "The Johnsons", distance: "1.2 miles", teaches: ["Science", "Math"], kids: "3 kids (ages 6, 9, 13)" },
  { name: "The Chen Family", distance: "2.1 miles", teaches: ["Chinese", "Art"], kids: "2 kids (ages 7, 10)" },
  { name: "The Wilsons", distance: "0.5 miles", teaches: ["Music", "Drama"], kids: "1 kid (age 9)" },
];

const events = [
  { name: "Field trip to Science Museum", date: "Jan 25" },
  { name: "Group PE at Lincoln Park", date: "Jan 28" },
  { name: "Art Exhibition", date: "Feb 2" },
];

export default function DashboardPage() {
  const { data: session } = useSession();
  const [selectedChild, setSelectedChild] = useState<"Emma" | "Liam">("Emma");
  const [activeTab, setActiveTab] = useState<"today" | "calendar" | "pod" | "progress">("today");
  const [selectedLesson, setSelectedLesson] = useState<typeof emmaSchedule[0] | null>(null);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [completion, setCompletion] = useState(0);

  const currentSchedule = selectedChild === "Emma" ? emmaSchedule : liamSchedule;
  const currentLessonContent = selectedLesson ? lessonContent[selectedLesson.subject as keyof typeof lessonContent] : null;

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <svg className="w-8 h-8 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span className="text-xl font-semibold text-gray-900">HomeschoolAI</span>
              </Link>
            </div>

            {/* Family Switcher */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setSelectedChild("Emma")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedChild === "Emma"
                      ? "bg-white text-[#4F46E5] shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Emma
                </button>
                <button
                  onClick={() => setSelectedChild("Liam")}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    selectedChild === "Liam"
                      ? "bg-white text-[#4F46E5] shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  Liam
                </button>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600 hidden sm:block">
                  {session?.user?.name || "Demo User"}
                </span>
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Mobile Child Selector */}
        <div className="md:hidden mb-6">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedChild("Emma")}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedChild === "Emma"
                  ? "bg-white text-[#4F46E5] shadow-sm"
                  : "text-gray-600"
              }`}
            >
              Emma, 10 (Gr. 5)
            </button>
            <button
              onClick={() => setSelectedChild("Liam")}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedChild === "Liam"
                  ? "bg-white text-[#4F46E5] shadow-sm"
                  : "text-gray-600"
              }`}
            >
              Liam, 7 (Gr. 2)
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          {[
            { id: "today", label: "Today" },
            { id: "calendar", label: "Calendar" },
            { id: "pod", label: "Pod" },
            { id: "progress", label: "Progress" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-white text-[#4F46E5] shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Today's View - Three Panel Layout */}
        {activeTab === "today" && !selectedLesson && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Panel - Today's Schedule */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Today's Schedule {selectedChild === "Emma" ? "(Emma)" : "(Liam)"}
              </h2>
              <div className="space-y-3">
                {currentSchedule.map((lesson, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedLesson(lesson)}
                    className="p-4 rounded-xl border border-gray-100 hover:border-[#4F46E5] cursor-pointer transition-all hover:shadow-md"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-500">{lesson.time}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${lesson.color}`}>
                        {lesson.durationMinutes} min
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900">{lesson.subject}</h3>
                    <p className="text-sm text-gray-600">{lesson.topic}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedLesson(lesson)}
                      className="mt-3 w-full bg-[#4F46E5] text-white text-sm py-2 rounded-lg hover:bg-[#4338CA] transition-colors"
                    >
                      Start Lesson
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Panel - Quick View */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Lesson Preview</h2>
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <p className="text-gray-500">Select a lesson from the schedule to preview</p>
              </div>
            </div>

            {/* Right Panel - Weekly Overview */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Weekly Overview</h2>
                <button
                  onClick={() => setShowRescheduleModal(true)}
                  className="text-sm text-[#4F46E5] hover:text-[#4338CA] font-medium"
                >
                  AI Adjust
                </button>
              </div>
              <div className="space-y-2 text-sm">
                {Object.entries(weeklyData).map(([day, schedules]) => (
                  <div key={day} className="flex items-center gap-2 py-2 border-b border-gray-50 last:border-0">
                    <span className="w-8 font-medium text-gray-500 capitalize">{day}</span>
                    <div className="flex-1 flex gap-1 flex-wrap">
                      {(schedules as any)[selectedChild].map((subj: string, i: number) => (
                        <span
                          key={i}
                          className={`px-2 py-0.5 rounded text-xs font-medium ${
                            subj === "Math" ? "bg-blue-100 text-blue-700" :
                            subj === "Science" ? "bg-green-100 text-green-700" :
                            subj === "English" ? "bg-purple-100 text-purple-700" :
                            subj === "Reading" ? "bg-orange-100 text-orange-700" :
                            subj === "Art" ? "bg-pink-100 text-pink-700" :
                            "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Lesson Viewer */}
        {activeTab === "today" && selectedLesson && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setSelectedLesson(null)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Schedule
              </button>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${selectedLesson.color}`}>
                {selectedLesson.subject}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedLesson.topic}</h1>
                <p className="text-gray-600 mb-6">{selectedChild} · {selectedLesson.time} · {selectedLesson.durationMinutes} min</p>

                {/* Objectives */}
                <div className="mb-6">
                  <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Learning Objectives</h2>
                  <ul className="space-y-2">
                    {currentLessonContent?.objectives.map((obj, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className="w-5 h-5 text-[#10B981] mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Steps */}
                <div className="mb-6">
                  <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Step-by-Step Instructions</h2>
                  <ol className="space-y-3">
                    {currentLessonContent?.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4F46E5] text-white text-sm flex items-center justify-center font-medium">
                          {i + 1}
                        </span>
                        <span className="text-gray-700 pt-0.5">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={currentLessonContent?.worksheet}
                    className="inline-flex items-center gap-2 bg-[#10B981] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#059669] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Worksheet
                  </a>
                </div>
              </div>

              <div>
                {/* Video */}
                <div className="mb-6">
                  <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Video Lesson</h2>
                  <div className="aspect-video bg-gray-100 rounded-xl overflow-hidden">
                    <iframe
                      src={currentLessonContent?.video}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3">Lesson Progress</h2>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Completion</span>
                      <span className="font-medium text-gray-900">{completion}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#10B981] rounded-full transition-all duration-300"
                        style={{ width: `${completion}%` }}
                      />
                    </div>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => setCompletion(Math.min(100, completion + 25))}
                        className="flex-1 bg-[#4F46E5] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#4338CA] transition-colors"
                      >
                        Mark Progress
                      </button>
                      <button
                        onClick={() => { setCompletion(100); }}
                        disabled={completion === 100}
                        className="flex-1 bg-[#10B981] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Mark Complete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Calendar View */}
        {activeTab === "calendar" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Weekly Calendar</h2>
            <div className="grid md:grid-cols-5 gap-4">
              {Object.entries(weeklyData).map(([day, schedules]) => (
                <div key={day} className="border border-gray-100 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 capitalize mb-3">{day}</h3>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Emma</p>
                      <div className="flex flex-wrap gap-1">
                        {(schedules as any).Emma.map((subj: string, i: number) => (
                          <span
                            key={i}
                            className={`px-2 py-0.5 rounded text-xs font-medium ${
                              subj === "Math" ? "bg-blue-100 text-blue-700" :
                              subj === "Science" ? "bg-green-100 text-green-700" :
                              subj === "English" ? "bg-purple-100 text-purple-700" :
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {subj}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Liam</p>
                      <div className="flex flex-wrap gap-1">
                        {(schedules as any).Liam.map((subj: string, i: number) => (
                          <span
                            key={i}
                            className={`px-2 py-0.5 rounded text-xs font-medium ${
                              subj === "Math" ? "bg-blue-100 text-blue-700" :
                              subj === "Reading" ? "bg-orange-100 text-orange-700" :
                              subj === "Art" ? "bg-pink-100 text-pink-700" :
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {subj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pod Community */}
        {activeTab === "pod" && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Nearby Families</h2>
              <div className="space-y-4">
                {podFamilies.map((family, idx) => (
                  <div key={idx} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{family.name}</h3>
                        <p className="text-sm text-gray-500">{family.distance} · {family.kids}</p>
                      </div>
                      <span className="px-3 py-1 bg-[#10B981]/10 text-[#10B981] text-sm rounded-full font-medium">
                        Available
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {family.teaches.map((t, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md">
                          Can teach: {t}
                        </span>
                      ))}
                    </div>
                    <button className="w-full bg-[#4F46E5] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#4338CA] transition-colors">
                      Request Connection
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                <div className="space-y-4">
                  {events.map((event, idx) => (
                    <div key={idx} className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                      <div className="w-12 h-12 bg-[#4F46E5]/10 rounded-xl flex items-center justify-center">
                        <svg className="w-6 h-6 text-[#4F46E5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{event.name}</h4>
                        <p className="text-sm text-gray-500">{event.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Progress Tracker */}
        {activeTab === "progress" && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Emma's Progress */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Emma's Progress</h2>
              <div className="space-y-4">
                {[
                  { subject: "Math", progress: 80, status: "2 lessons ahead", statusColor: "text-[#10B981]" },
                  { subject: "Science", progress: 65, status: "On track", statusColor: "text-[#4F46E5]" },
                  { subject: "English", progress: 45, status: "1 lesson behind", statusColor: "text-amber-600" },
                  { subject: "History", progress: 70, status: "On track", statusColor: "text-[#4F46E5]" },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-900">{item.subject}</span>
                      <span className={item.statusColor}>{item.status}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#4F46E5] rounded-full"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-[#4F46E5]/5 rounded-xl">
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-[#4F46E5] mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">AI Recommendation:</span> Consider adding an extra 15 minutes of reading practice this week to help Emma catch up in English.
                  </p>
                </div>
              </div>
            </div>

            {/* Liam's Progress */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Liam's Progress</h2>
              <div className="space-y-4">
                {[
                  { subject: "Reading", progress: 70, status: "On track", statusColor: "text-[#4F46E5]" },
                  { subject: "Math", progress: 85, status: "2 lessons ahead", statusColor: "text-[#10B981]" },
                  { subject: "Art", progress: 90, status: "Excellent!", statusColor: "text-[#10B981]" },
                  { subject: "Music", progress: 60, status: "Starting", statusColor: "text-gray-500" },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-900">{item.subject}</span>
                      <span className={item.statusColor}>{item.status}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#4F46E5] rounded-full"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-[#4F46E5]/5 rounded-xl">
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-[#4F46E5] mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <p className="text-sm text-gray-700">
                    <span className="font-medium">AI Recommendation:</span> Liam is doing great with Art! Keep encouraging his creativity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
        <div className="flex justify-around">
          {[
            { id: "today", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
            { id: "calendar", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
            { id: "pod", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
            { id: "progress", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as typeof activeTab)}
              className={`flex flex-col items-center py-2 px-4 ${
                activeTab === item.id ? "text-[#4F46E5]" : "text-gray-400"
              }`}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              <span className="text-xs mt-1 capitalize">{item.id === "today" ? "Today" : item.id}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* AI Adjust Modal */}
      {showRescheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">AI Adjust Schedule</h2>
              <button
                onClick={() => setShowRescheduleModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <p className="text-gray-600 mb-4">Got a busy day? Tell us what's changed and we'll reschedule.</p>
            <textarea
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent outline-none resize-none"
              rows={4}
              placeholder="e.g., We have a dentist appointment on Thursday at 2pm..."
            />
            <button
              onClick={() => setShowRescheduleModal(false)}
              className="mt-4 w-full bg-[#4F46E5] text-white py-3 rounded-lg font-medium hover:bg-[#4338CA] transition-colors"
            >
              Reschedule
            </button>
          </div>
        </div>
      )}

      {/* Mobile nav padding */}
      <div className="md:hidden h-20" />
    </div>
  );
}
