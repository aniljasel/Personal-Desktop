
import React from "react";
import { User, Briefcase, Settings, FolderOpen, FileText } from "lucide-react";

const DesktopIcons = ({ onOpenWindow }: { onOpenWindow: (win: string) => void }) => {
  const icons = [
    { key: "about", label: "About Me", icon: User },
    { key: "skills", label: "Skills", icon: Settings },
    { key: "projects", label: "Projects", icon: FolderOpen },
    { key: "contact", label: "Contact", icon: Briefcase },
    { key: "resume", label: "Resume", icon: FileText }, // NEW
  ];

  return (
    <div className="absolute top-4 left-4 flex flex-col gap-6 z-10">
      {icons.map(({ key, label, icon: Icon }) => (
        <div
          key={key}
          className="flex flex-col items-center cursor-pointer group select-none"
          onDoubleClick={() => onOpenWindow(key)}
        >
          <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center group-hover:bg-white/30 transition-all duration-200 shadow-lg">
            <Icon size={24} className="text-white" />
          </div>
          <span className="text-white text-xs mt-1 text-center font-medium drop-shadow-md">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default DesktopIcons;

