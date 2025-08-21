
import React, { useState } from "react";
import { Search, User, Monitor, Computer, Mail, FileText } from "lucide-react";

const searchApps = [
  { key: "about", label: "About Me", icon: <User size={22} strokeWidth={2.1} /> },
  { key: "skills", label: "Skills", icon: <Monitor size={22} strokeWidth={2.1} /> },
  { key: "projects", label: "Projects", icon: <Computer size={22} strokeWidth={2.1} /> },
  { key: "contact", label: "Contact", icon: <Mail size={22} strokeWidth={2.1} /> },
  { key: "resume", label: "Resume", icon: <FileText size={22} strokeWidth={2.1} /> },
];

const SearchModal = ({
  onClose,
  onOpenWindow,
}: {
  onClose: () => void;
  onOpenWindow: (win: string) => void;
}) => {
  const [query, setQuery] = useState("");

  const filtered =
    query.trim() === ""
      ? searchApps
      : searchApps.filter((app) =>
          app.label.toLowerCase().includes(query.toLowerCase())
        );

  function handleOpen(key: string) {
    onOpenWindow(key);
    onClose();
  }

  React.useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  // Clicking on the dimmed background should also close the modal
  function handleBgClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40" onClick={handleBgClick}>
      <div className="relative w-full max-w-xl px-2 md:px-0">
        <div className="backdrop-blur-md bg-white/80 border border-blue-300/60 rounded-2xl shadow-2xl animate-fade-in p-4 md:p-8 flex flex-col gap-2 relative">
          {/* Close button removed for cleaner UI */}
          <div className="flex items-center gap-2 mb-3 border border-blue-200 bg-white/80 rounded-lg px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-400">
            <Search size={20} className="text-blue-500 opacity-85" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-lg md:text-xl px-1 outline-none placeholder:text-blue-300 font-medium"
              placeholder="Type to search windows..."
              onKeyDown={e => {
                if (e.key === "Enter" && filtered.length > 0) {
                  handleOpen(filtered[0].key);
                }
              }}
            />
          </div>
          <ul className="mt-2 md:mt-4">
            {filtered.length === 0 && (
              <li className="text-gray-400 py-6 text-center text-base select-none">
                No results found.
              </li>
            )}
            {filtered.map(app =>
              <li
                key={app.key}
                className="flex items-center gap-4 hover:bg-blue-100/50 rounded-xl px-4 py-3 cursor-pointer transition-all group mb-1"
                onClick={() => handleOpen(app.key)}
                tabIndex={0}
                onKeyDown={e => (e.key === "Enter" ? handleOpen(app.key) : undefined)}
                aria-label={app.label}
                role="button"
              >
                <span className="text-blue-600 group-hover:scale-110 transition-transform duration-150">{app.icon}</span>
                <span className="font-semibold text-gray-800 text-lg">{app.label}</span>
              </li>
            )}
          </ul>
          <div className="text-right mt-5 text-sm text-blue-400">
            <span className="bg-blue-50 px-2 py-1 rounded mr-2">ESC</span>
            to close
            <span className="mx-2">·</span>
            <span className="bg-blue-50 px-2 py-1 rounded mr-2">Enter</span>
            quick open
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

