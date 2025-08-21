import React, { useState } from "react";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";
import Win11Window from "@/components/Win11Window";
import Taskbar from "@/components/Taskbar";
import StartMenu from "@/components/StartMenu";
import DesktopIcons from "@/components/DesktopIcons";
import SearchModal from "@/components/SearchModal";
import Resume from "@/components/Resume";
import ChatBotPanel from "@/components/ChatBotPanel";
// REMOVE: import AnimatedBackground from "@/components/AnimatedBackground";

// Window states
type WindowState = 'normal' | 'minimized' | 'maximized';

interface WindowData {
  x: number;
  y: number;
  width: number;
  height: number;
  state: WindowState;
  prevState?: { x: number; y: number; width: number; height: number };
}

// Initial window positions and sizes
const initialWindowData: { [key: string]: WindowData } = {
  about: { x: 100, y: 60, width: 600, height: 500, state: 'normal' },
  skills: { x: 200, y: 120, width: 650, height: 550, state: 'normal' },
  projects: { x: 300, y: 180, width: 700, height: 600, state: 'normal' },
  contact: { x: 150, y: 240, width: 550, height: 450, state: 'normal' },
  resume: { x: 220, y: 80, width: 720, height: 720, state: 'normal' },
};

const windows = [
  { key: "about", label: "About Me", content: <About /> },
  { key: "skills", label: "Skills", content: <Skills /> },
  { key: "projects", label: "Projects", content: <Projects /> },
  { key: "contact", label: "Contact", content: <ContactForm /> },
  { key: "resume", label: "Resume", content: <Resume /> },
];

const Desktop = () => {
  const [opened, setOpened] = useState<string[]>([]);
  const [focused, setFocused] = useState<string>("");
  const [windowData, setWindowData] = useState<{[key: string]: WindowData}>(initialWindowData);
  const [showStartMenu, setShowStartMenu] = useState(false);
  const [isResizing, setIsResizing] = useState<{ window: string; direction: string } | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);

  // Window controls
  function minimizeWindow(winKey: string) {
    setWindowData(prev => ({
      ...prev,
      [winKey]: { ...prev[winKey], state: 'minimized' }
    }));
    // Focus next available window
    const visibleWindows = opened.filter(w => w !== winKey && windowData[w]?.state !== 'minimized');
    setFocused(visibleWindows[0] || '');
  }

  function maximizeWindow(winKey: string) {
    setWindowData(prev => {
      const current = prev[winKey];
      if (current.state === 'maximized') {
        // Restore to previous state
        return {
          ...prev,
          [winKey]: {
            ...current.prevState!,
            state: 'normal',
            prevState: undefined
          }
        };
      } else {
        // Maximize
        return {
          ...prev,
          [winKey]: {
            x: 0,
            y: 0,
            width: window.innerWidth,
            height: window.innerHeight - 48, // Account for taskbar
            state: 'maximized',
            prevState: { x: current.x, y: current.y, width: current.width, height: current.height }
          }
        };
      }
    });
  }

  // Drag functionality
  function startDrag(e: React.MouseEvent, winKey: string) {
    e.preventDefault();
    setFocused(winKey);
    
    const current = windowData[winKey];
    if (current.state === 'maximized') return;

    const shiftX = e.clientX - current.x;
    const shiftY = e.clientY - current.y;

    function moveWindow(ev: MouseEvent) {
      setWindowData(prev => ({
        ...prev,
        [winKey]: {
          ...prev[winKey],
          x: Math.max(0, Math.min(ev.clientX - shiftX, window.innerWidth - prev[winKey].width)),
          y: Math.max(0, Math.min(ev.clientY - shiftY, window.innerHeight - prev[winKey].height - 48))
        }
      }));
    }

    function stopDrag() {
      document.removeEventListener("mousemove", moveWindow);
      document.removeEventListener("mouseup", stopDrag);
    }

    document.addEventListener("mousemove", moveWindow);
    document.addEventListener("mouseup", stopDrag);
  }

  // Resize functionality
  function startResize(e: React.MouseEvent, winKey: string, direction: string) {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing({ window: winKey, direction });

    const current = windowData[winKey];
    const startX = e.clientX;
    const startY = e.clientY;
    const startWidth = current.width;
    const startHeight = current.height;
    const startPosX = current.x;
    const startPosY = current.y;

    function resize(ev: MouseEvent) {
      const deltaX = ev.clientX - startX;
      const deltaY = ev.clientY - startY;

      let newWidth = startWidth;
      let newHeight = startHeight;
      let newX = startPosX;
      let newY = startPosY;

      if (direction.includes('e')) newWidth = Math.max(300, startWidth + deltaX);
      if (direction.includes('w')) {
        newWidth = Math.max(300, startWidth - deltaX);
        newX = startPosX + (startWidth - newWidth);
      }
      if (direction.includes('s')) newHeight = Math.max(200, startHeight + deltaY);
      if (direction.includes('n')) {
        newHeight = Math.max(200, startHeight - deltaY);
        newY = startPosY + (startHeight - newHeight);
      }

      setWindowData(prev => ({
        ...prev,
        [winKey]: {
          ...prev[winKey],
          x: Math.max(0, newX),
          y: Math.max(0, newY),
          width: Math.min(newWidth, window.innerWidth - newX),
          height: Math.min(newHeight, window.innerHeight - newY - 48)
        }
      }));
    }

    function stopResize() {
      setIsResizing(null);
      document.removeEventListener("mousemove", resize);
      document.removeEventListener("mouseup", stopResize);
    }

    document.addEventListener("mousemove", resize);
    document.addEventListener("mouseup", stopResize);
  }

  // Open window and bring to front
  function openWindow(winKey: string) {
    if (!opened.includes(winKey)) {
      setOpened(prev => [...prev, winKey]);
    }
    // If minimized, restore it
    if (windowData[winKey]?.state === 'minimized') {
      setWindowData(prev => ({
        ...prev,
        [winKey]: { ...prev[winKey], state: 'normal' }
      }));
    }
    setFocused(winKey);
    setShowStartMenu(false);
    setShowSearch(false);
  }

  // Close window
  function closeWindow(winKey: string) {
    setOpened(prev => prev.filter(k => k !== winKey));
    const remainingWindows = opened.filter(k => k !== winKey && windowData[k]?.state !== 'minimized');
    setFocused(remainingWindows[0] || "");
  }

  // Toggle start menu
  function toggleStartMenu() {
    setShowStartMenu(!showStartMenu);
  }

  // Get z-index for proper stacking
  function getZ(win: string) {
    const idx = opened.indexOf(win);
    return focused === win ? 100 : 30 + idx;
  }

  // Pass a handler to Taskbar search button to open SearchModal
  function handleSearchOpen() {
    setShowSearch(true);
    setShowStartMenu(false);
    setShowChatBot(false);
  }

  // Handler for ChatBot button - Fixed
  function handleChatBotToggle() {
    console.log("ChatBot button clicked, current state:", showChatBot);
    setShowChatBot(prev => !prev);
    setShowStartMenu(false);
    setShowSearch(false);
  }

  // Responsive
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800"
      onClick={(e) => {
        // Only close modals if clicking on background, not on the modals themselves
        if (e.target === e.currentTarget) {
          setShowStartMenu(false);
          setShowSearch(false);
          setShowChatBot(false);
        }
      }}
    >
      {/* Windows 11 Wallpaper */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920&h=1080&fit=crop')`
        }}
      />
      {/* Animated floating tech icons REMOVED */}
      {/* <AnimatedBackground /> */}
      {/* Desktop Icons */}
      <DesktopIcons onOpenWindow={openWindow} />
      {/* Render floating windows */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {opened.map(win => {
          const data = windowData[win];
          if (!data || data.state === 'minimized') return null;

          return (
            <div
              key={win}
              style={{
                position: "absolute",
                left: isMobile ? 0 : data.x,
                top: isMobile ? 0 : data.y,
                width: isMobile ? "100vw" : data.width,
                height: isMobile ? "100vh" : data.height,
                zIndex: getZ(win),
                pointerEvents: "auto"
              }}
              className={`transition-all duration-300 ease-out ${
                focused === win ? "ring-2 ring-blue-400/50 shadow-2xl" : "shadow-lg"
              } select-none bg-transparent`}
              onClick={() => setFocused(win)}
            >
              {/* Window Controls and Content */}
              <WindowFrame
                winKey={win}
                title={windows.find(w => w.key === win)?.label || ''}
                onDrag={startDrag}
                onMinimize={minimizeWindow}
                onMaximize={maximizeWindow}
                onClose={closeWindow}
                onResize={startResize}
                isMaximized={data.state === 'maximized'}
                isMobile={isMobile}
              >
                {/* Remove extra bottom space in content */}
                <Win11Window className="!p-6 !mb-0 !border-t-0 !h-full !overflow-auto" style={{ borderRadius: 0 }}>
                  {windows.find(w => w.key === win)?.content}
                </Win11Window>
              </WindowFrame>
            </div>
          );
        })}
      </div>
      {/* Start Menu */}
      {showStartMenu && (
        <div onClick={(e) => e.stopPropagation()}>
          <StartMenu
            onClose={() => setShowStartMenu(false)}
            onOpenWindow={openWindow}
          />
        </div>
      )}
      {/* Search Modal */}
      {showSearch && (
        <div onClick={(e) => e.stopPropagation()}>
          <SearchModal
            onClose={() => setShowSearch(false)}
            onOpenWindow={openWindow}
          />
        </div>
      )}
      {/* ChatBot Panel */}
      <div onClick={(e) => e.stopPropagation()}>
        <ChatBotPanel
          open={showChatBot}
          onClose={() => setShowChatBot(false)}
        />
      </div>
      {/* Taskbar */}
      <Taskbar
        openWindow={openWindow}
        focused={focused}
        onToggleStart={toggleStartMenu}
        openedWindows={opened.filter(w => windowData[w]?.state !== 'minimized')}
        minimizedWindows={opened.filter(w => windowData[w]?.state === 'minimized')}
        onSearch={handleSearchOpen}
        onChatBot={handleChatBotToggle}
        showChatBot={showChatBot}
      />
    </div>
  );
};

// Window Frame Component
const WindowFrame = ({ 
  winKey, 
  title, 
  children, 
  onDrag, 
  onMinimize, 
  onMaximize, 
  onClose, 
  onResize,
  isMaximized,
  isMobile 
}: {
  winKey: string;
  title: string;
  children: React.ReactNode;
  onDrag: (e: React.MouseEvent, winKey: string) => void;
  onMinimize: (winKey: string) => void;
  onMaximize: (winKey: string) => void;
  onClose: (winKey: string) => void;
  onResize: (e: React.MouseEvent, winKey: string, direction: string) => void;
  isMaximized: boolean;
  isMobile: boolean;
}) => {
  return (
    <div className="relative w-full h-full">
      {/* Resize Handles */}
      {!isMaximized && !isMobile && (
        <>
          <div className="absolute -top-1 left-2 right-2 h-2 cursor-n-resize z-50 hover:bg-blue-500/20 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 'n')} />
          <div className="absolute -bottom-1 left-2 right-2 h-2 cursor-s-resize z-50 hover:bg-blue-500/20 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 's')} />
          <div className="absolute -left-1 top-2 bottom-2 w-2 cursor-w-resize z-50 hover:bg-blue-500/20 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 'w')} />
          <div className="absolute -right-1 top-2 bottom-2 w-2 cursor-e-resize z-50 hover:bg-blue-500/20 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 'e')} />
          <div className="absolute -top-1 -left-1 w-3 h-3 cursor-nw-resize z-50 hover:bg-blue-500/30 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 'nw')} />
          <div className="absolute -top-1 -right-1 w-3 h-3 cursor-ne-resize z-50 hover:bg-blue-500/30 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 'ne')} />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 cursor-sw-resize z-50 hover:bg-blue-500/30 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 'sw')} />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 cursor-se-resize z-50 hover:bg-blue-500/30 transition-colors duration-200" 
               onMouseDown={(e) => onResize(e, winKey, 'se')} />
        </>
      )}

      {/* Title Bar */}
      <div
        className="w-full flex items-center cursor-move px-4 py-3 bg-white/95 backdrop-blur-sm border-b border-gray-200/50 transition-all duration-300 ease-out select-none"
        onMouseDown={isMobile ? undefined : (e) => onDrag(e, winKey)}
        onDoubleClick={() => onMaximize(winKey)}
        style={{ userSelect: "none", borderRadius: 0 }}
      >
        <div className="flex-1 font-medium text-gray-800 text-sm">{title}</div>
        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(winKey); }}
            className="w-11 h-8 flex items-center justify-center hover:bg-gray-200/80 transition-all duration-200 ease-out"
            title="Minimize"
            style={{ borderRadius: 0 }}
          >
            <div className="w-3 h-0.5 bg-gray-600" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onMaximize(winKey); }}
            className="w-11 h-8 flex items-center justify-center hover:bg-gray-200/80 transition-all duration-200 ease-out"
            title={isMaximized ? "Restore" : "Maximize"}
            style={{ borderRadius: 0 }}
          >
            {isMaximized ? (
              <div className="w-3 h-3 border border-gray-600 relative">
                <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 border border-gray-600 bg-white" />
              </div>
            ) : (
              <div className="w-3 h-3 border border-gray-600" />
            )}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onClose(winKey); }}
            className="w-11 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-200 ease-out"
            title="Close"
            style={{ borderRadius: 0 }}
          >
            <div className="w-3 h-3 relative">
              <div className="absolute inset-0 w-full h-0.5 bg-current transform rotate-45 top-1" />
              <div className="absolute inset-0 w-full h-0.5 bg-current transform -rotate-45 top-1" />
            </div>
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="w-full h-[calc(100%-60px)] overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default Desktop;
