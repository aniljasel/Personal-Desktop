
import React, { useState } from "react";
import { User, Briefcase, Settings, FolderOpen, Power, Search, FileText } from "lucide-react";

const StartMenu = ({ 
  onClose, 
  onOpenWindow 
}: { 
  onClose: () => void; 
  onOpenWindow: (win: string) => void; 
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const apps = [
    { key: "about", label: "About Me", icon: User, color: "bg-blue-500" },
    { key: "skills", label: "Skills", icon: Settings, color: "bg-green-500" },
    { key: "projects", label: "Projects", icon: FolderOpen, color: "bg-orange-500" },
    { key: "contact", label: "Contact", icon: Briefcase, color: "bg-purple-500" },
    { key: "resume", label: "Resume", icon: FileText, color: "bg-red-500" },
  ];

  // Filter apps based on search query
  const filteredApps = apps.filter(app => 
    app.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePowerClick = () => {
    if (confirm("Are you sure you want to shut down?")) {
      // Close all windows and show a shutdown effect
      window.location.reload();
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div 
      className="absolute bottom-12 left-4 w-96 h-[32rem] bg-gray-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-700/50 z-50 animate-scale-in"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Search Bar */}
      <div className="p-4 border-b border-gray-700/50">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Type here to search"
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full bg-gray-800/50 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Pinned Apps */}
      <div className="p-4">
        <h3 className="text-white text-sm font-medium mb-3">Pinned</h3>
        <div className="grid grid-cols-6 gap-3">
          {filteredApps.map(({ key, label, icon: Icon, color }) => (
            <div
              key={key}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => onOpenWindow(key)}
            >
              <div className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shadow-lg`}>
                <Icon size={20} className="text-white" />
              </div>
              <span className="text-white text-xs mt-1 text-center truncate w-full">
                {label}
              </span>
            </div>
          ))}
        </div>
        {filteredApps.length === 0 && searchQuery && (
          <div className="text-center text-gray-400 text-sm mt-4">
            No apps found for "{searchQuery}"
          </div>
        )}
      </div>

      {/* Power Button */}
      <div className="absolute bottom-4 right-4">
        <button 
          onClick={handlePowerClick}
          className="w-10 h-10 bg-gray-800/50 hover:bg-red-600/50 rounded-lg flex items-center justify-center transition-colors"
          title="Shut down"
        >
          <Power size={16} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default StartMenu;
