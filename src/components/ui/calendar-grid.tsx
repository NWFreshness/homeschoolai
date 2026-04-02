"use client";

interface CalendarGridProps {
  weekDays: string[];
  lessons: Array<{
    day: number;
    time: string;
    title: string;
    subject: string;
  }>;
  currentDay?: number;
}

const subjectColors: Record<string, string> = {
  Math: "bg-blue-500",
  Science: "bg-green-500",
  English: "bg-purple-500",
  History: "bg-yellow-500",
  Art: "bg-pink-500",
  Music: "bg-red-500",
  default: "bg-gray-500",
};

function CalendarGrid({ weekDays, lessons, currentDay = 0 }: CalendarGridProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <div className="grid grid-cols-7 border-b border-gray-200">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`px-2 py-3 text-center text-sm font-medium ${
              index === currentDay ? "bg-indigo-50 text-indigo-600" : "text-gray-600"
            }`}
          >
            <div className="flex flex-col items-center">
              <span>{day}</span>
              {index === currentDay && (
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full mt-1" />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 min-h-[200px]">
        {weekDays.map((_, dayIndex) => {
          const dayLessons = lessons.filter((l) => l.day === dayIndex);

          return (
            <div
              key={dayIndex}
              className={`border-r border-gray-100 p-2 ${
                dayIndex === currentDay ? "bg-indigo-50/30" : ""
              }`}
            >
              <div className="space-y-1">
                {dayLessons.map((lesson, idx) => (
                  <div
                    key={idx}
                    className="text-xs p-1.5 rounded bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-1 mb-0.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          subjectColors[lesson.subject] || subjectColors.default
                        }`}
                      />
                      <span className="font-medium text-gray-900 truncate">
                        {lesson.time}
                      </span>
                    </div>
                    <p className="text-gray-600 truncate">{lesson.title}</p>
                  </div>
                ))}
                {dayLessons.length === 0 && (
                  <div className="h-full flex items-center justify-center">
                    <span className="text-gray-300 text-xs">-</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export { CalendarGrid };
