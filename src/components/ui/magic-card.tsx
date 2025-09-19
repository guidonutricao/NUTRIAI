"use client";

import React, { useCallback, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface MagicCardProps {
  children: React.ReactNode;
  className?: string;
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
}

export const MagicCard: React.FC<MagicCardProps> = ({
  children,
  className,
  gradientSize = 200,
  gradientColor = "#262626",
  gradientOpacity = 0.8,
}) => {
  const divRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (divRef.current) {
        const rect = divRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        divRef.current.style.setProperty("--x", `${x}px`);
        divRef.current.style.setProperty("--y", `${y}px`);
      }
    },
    []
  );

  useEffect(() => {
    const div = divRef.current;
    if (div) {
      div.addEventListener("mousemove", handleMouseMove);
      return () => div.removeEventListener("mousemove", handleMouseMove);
    }
  }, [handleMouseMove]);

  return (
    <div
      ref={divRef}
      className={cn(
        "relative overflow-hidden rounded-xl border border-gray-800 bg-gray-950 p-6",
        "before:absolute before:inset-0 before:rounded-xl before:p-px before:opacity-0 before:transition-opacity before:duration-500",
        "before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent",
        "hover:before:opacity-100",
        "after:absolute after:inset-px after:rounded-xl after:bg-gray-950",
        className
      )}
      style={
        {
          "--gradient-size": `${gradientSize}px`,
          "--gradient-color": gradientColor,
          "--gradient-opacity": gradientOpacity,
        } as React.CSSProperties
      }
    >
      <div className="relative z-10">{children}</div>
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 hover:opacity-100"
        style={{
          background: `radial-gradient(var(--gradient-size) circle at var(--x, 0) var(--y, 0), ${gradientColor}${Math.round(
            gradientOpacity * 255
          ).toString(16)}, transparent 70%)`,
        }}
      />
    </div>
  );
};