"use client";

import { CalendarDays, BookOpen, MoreHorizontal } from "lucide-react";

interface MobileBottomNavProps {
  activeTab: "today" | "lessons" | "more";
  onTabChange: (tab: "today" | "lessons" | "more") => void;
}

function MobileBottomNav({ activeTab, onTabChange }: MobileBottomNavProps) {
  const tabs = [
    { id: "today" as const, label: "Today", icon: CalendarDays },
    { id: "lessons" as const, label: "Lessons", icon: BookOpen },
    { id: "more" as const, label: "More", icon: MoreHorizontal },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-inset-bottom md:hidden">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors
                focus:outline-none focus:ring-2 focus:ring-indigo-500
                ${isActive ? "text-indigo-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <Icon className={`w-6 h-6 ${isActive ? "stroke-2" : ""}`} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export { MobileBottomNav };
