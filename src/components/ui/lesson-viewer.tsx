"use client";

import { CheckCircle2, Video, ListChecks, Package } from "lucide-react";
import { Card, CardHeader, CardBody, CardFooter } from "./card";
import { Button } from "./button";

interface LessonViewerProps {
  title: string;
  subject: string;
  objectives: string[];
  instructions: string[];
  materials: string[];
  videoUrl?: string;
  progress?: number;
  onMarkComplete?: () => void;
}

function LessonViewer({
  title,
  subject,
  objectives,
  instructions,
  materials,
  videoUrl,
  progress = 0,
  onMarkComplete,
}: LessonViewerProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">{subject}</span>
            <span className="text-sm text-gray-500">{progress}% complete</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mt-1">{title}</h2>
        </CardHeader>

        <CardBody>
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mb-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-3">
              <Video className="w-5 h-5 text-indigo-600" />
              Video Lesson
            </h3>
            <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
              {videoUrl ? (
                <video src={videoUrl} className="w-full h-full rounded-xl" controls />
              ) : (
                <div className="text-gray-400 flex flex-col items-center gap-2">
                  <Video className="w-12 h-12" />
                  <span>Video placeholder</span>
                </div>
              )}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-3">
              <ListChecks className="w-5 h-5 text-indigo-600" />
              Learning Objectives
            </h3>
            <ul className="space-y-2">
              {objectives.map((objective, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-700">
                  <span className="text-indigo-600 mt-1">•</span>
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Step-by-Step Instructions</h3>
            <ol className="space-y-4">
              {instructions.map((instruction, index) => (
                <li key={index} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </span>
                  <span className="text-gray-700 pt-0.5">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mb-6">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900 mb-3">
              <Package className="w-5 h-5 text-indigo-600" />
              Materials Needed
            </h3>
            <div className="flex flex-wrap gap-2">
              {materials.map((material, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                >
                  {material}
                </span>
              ))}
            </div>
          </div>
        </CardBody>

        <CardFooter>
          <Button variant="primary" onClick={onMarkComplete} className="w-full">
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Mark as Complete
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export { LessonViewer };
