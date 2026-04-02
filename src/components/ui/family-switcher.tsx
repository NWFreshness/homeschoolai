"use client";

interface Child {
  id: string;
  name: string;
  grade: string;
  avatarInitial?: string;
}

interface FamilySwitcherProps {
  children: Child[];
  activeChildId: string;
  onSwitch: (childId: string) => void;
}

function FamilySwitcher({ children, activeChildId, onSwitch }: FamilySwitcherProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      {children.map((child) => {
        const isActive = child.id === activeChildId;
        const initial = child.avatarInitial || child.name.charAt(0).toUpperCase();

        return (
          <button
            key={child.id}
            onClick={() => onSwitch(child.id)}
            className={`
              flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
              whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-indigo-500
              ${isActive
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
              }
            `}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${isActive ? "bg-indigo-500 text-white" : "bg-indigo-100 text-indigo-600"}`}
            >
              {initial}
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">{child.name}</p>
              <p className={`text-xs ${isActive ? "text-indigo-200" : "text-gray-500"}`}>
                Grade {child.grade}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

export { FamilySwitcher };
