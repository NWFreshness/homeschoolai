"use client";

import { Clock, Play } from "lucide-react";
import { Card } from "./card";
import { Button } from "./button";

export type LessonStatus = "pending" | "in-progress" | "completed";

interface LessonCardProps {
  id: string;
  title: string;
  subject: string;
  startTime: string;
  duration: number;
  status: LessonStatus;
  onStart?: (id: string) => void;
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

const statusConfig: Record<LessonStatus, { label: string; color: string }> = {
  pending: { label: "Pending", color: "text-gray-500" },
  "in-progress": { label: "In Progress", color: "text-blue-500" },
  completed: { label: "Completed", color: "text-green-500" },
};

function LessonCard({ id, title, subject, startTime, duration, status, onStart }: LessonCardProps) {
  const subjectColor = subjectColors[subject] || subjectColors.default;
  const statusInfo = statusConfig[status];

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${subjectColor}`} />
            <span className="text-sm text-gray-500">{subject}</span>
          </div>
          <span className={`text-sm font-medium ${statusInfo.color}`}>
            {statusInfo.label}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{startTime}</span>
          </div>
          <span>{duration} min</span>
        </div>

        {status !== "completed" && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onStart?.(id)}
            className="w-full"
          >
            <Play className="w-4 h-4 mr-1" />
            {status === "in-progress" ? "Continue" : "Start Lesson"}
          </Button>
        )}
      </div>
    </Card>
  );
}

export { LessonCard };
