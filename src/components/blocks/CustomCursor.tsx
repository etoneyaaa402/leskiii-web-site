
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;
  
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setVisible(true);
  
      const target = e.target as HTMLElement;
  
      setIsHovering(
        !!target.closest(
          'a, button, input, select, textarea, [role="button"], [data-cursor="hover"]'
        )
      );
    };
  
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
  
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
  
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  return (
    <div
      className={`custom-cursor ${isHovering ? "hover" : ""} ${
        isClicking ? "clicking" : ""
      }`}
      style={{
        left: position.x,
        top: position.y,
        opacity: visible ? 1 : 0,
      }}
    >
      <Image
        className="cursor-default"
        src="/cursor.png"
        alt=""
        width={34}
        height={34}
      />
      
      <Image
        className="cursor-hover"
        src="/cursor-hover.png"
        alt=""
        width={34}
        height={34}
      />
    </div>
  );
}
