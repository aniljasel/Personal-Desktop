
import React from "react";
import { cn } from "@/lib/utils";

type Win11WindowProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

const Win11Window = ({ children, className, style }: Win11WindowProps) => (
  <div
    className={cn(
      "win11-glass shadow-win11xl rounded-win11 p-8 mb-8 animate-fade-in",
      className
    )}
    style={style}
  >
    {children}
  </div>
);

export default Win11Window;
