import React from "react";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "./utils";

export const ImagePlaceholder = ({ text, className }: { text: string, className?: string }) => {
  return (
    <div className={cn("relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-sage-200 to-nude-200 border border-white/50 rounded-3xl shadow-inner", className)}>
      <div className="absolute inset-0 bg-white/20 backdrop-blur-sm animate-pulse"></div>
      <ImageIcon className="w-12 h-12 text-sage-600 mb-3 relative z-10 opacity-70" />
      <span className="text-sage-800 font-display font-medium text-center px-4 relative z-10 opacity-90">{text}</span>
    </div>
  );
};

