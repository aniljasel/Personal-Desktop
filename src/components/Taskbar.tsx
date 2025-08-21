
import React from "react";
import { Monitor, User, Computer, Mail, Search, Wind, Minimize, Bot } from "lucide-react";

const Taskbar = ({
  openWindow,
  focused,
  onToggleStart,
  openedWindows,
  minimizedWindows = [],
  onSearch, 
  onChatBot,
  showChatBot
}: {
  openWindow: (win: string) => void;
  focused: string;
  onToggleStart: () => void;
  openedWindows: string[];
  minimizedWindows?: string[];
  onSearch?: () => void;
  onChatBot?: () => void;
  showChatBot?: boolean;
}) => {
  const apps = [
    { key: "about", icon: User, label: "About" },
    { key: "skills", icon: Monitor, label: "Skills" },
    { key: "projects", icon: Computer, label: "Projects" },
    { key: "contact", icon: Mail, label: "Contact" },
  ];

  const allWindows = [...new Set([...openedWindows, ...minimizedWindows])];

  // Date/Time
  const now = new Date();
  const dateString = now.toLocaleDateString('en-US', {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
  const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handleChatBotClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("Taskbar ChatBot button clicked");
    onChatBot?.();
  };

  return (
    <div className="fixed left-0 right-0 bottom-0 z-40 h-12 bg-gray-900/80 backdrop-blur-xl border-t border-gray-700/30">
      <div className="flex items-center h-full px-2">
        {/* Start Button */}
        <button
          className="h-10 w-12 flex items-center justify-center hover:bg-white/10 rounded transition-colors mr-1"
          onClick={onToggleStart}
        >
          <Wind className="text-white" size={20} />
        </button>
        {/* Search Button */}
        <button
          className="h-10 w-12 flex items-center justify-center hover:bg-white/10 rounded transition-colors mr-1"
          onClick={(e) => { e.stopPropagation(); onSearch?.(); }}
        >
          <Search className="text-white" size={18} />
        </button>
        <div className="w-px h-6 bg-gray-600 mx-2" />
        {/* App Icons */}
        <div className="flex items-center gap-1">
          {apps.map(({ key, icon: Icon, label }) => {
            const isOpen = allWindows.includes(key);
            const isMinimized = minimizedWindows.includes(key);
            const isFocused = focused === key && !isMinimized;
            return (
              <button
                key={key}
                className={`h-10 w-12 flex items-center justify-center rounded transition-all duration-200 relative ${
                  isOpen
                    ? isMinimized
                      ? "bg-white/10 border border-white/20"
                      : "bg-white/20"
                    : "hover:bg-white/10"
                } ${isFocused ? "ring-1 ring-white/30" : ""}`}
                onClick={() => openWindow(key)}
                title={label}
              >
                <Icon
                  className={`${isFocused ? "text-blue-400" : "text-white"}`}
                  size={18}
                />
                {isMinimized && (
                  <Minimize className="absolute top-1 right-1 text-white" size={8} />
                )}
                {isOpen && !isMinimized && (
                  <div className="absolute bottom-0 w-6 h-0.5 bg-blue-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
        {/* System Tray & Chat bot */}
        <div className="ml-auto flex items-center text-white text-sm gap-1">
          {/* Date + Time */}
          <div className="px-3 flex gap-2 items-center select-none">
            <span className="text-gray-200">{dateString}</span>
            <span>{timeString}</span>
          </div>
          {/* ChatBot Button */}
          <button
            className={`h-10 w-12 flex items-center justify-center rounded transition-all duration-200 hover:bg-blue-500/20 ml-2 ${
              showChatBot ? "bg-blue-600/60 ring-2 ring-blue-400" : "hover:bg-white/10"
            }`}
            onClick={handleChatBotClick}
            title="AI Chat Bot"
          >
            <Bot className={`${showChatBot ? "text-blue-300" : "text-blue-400"}`} size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
