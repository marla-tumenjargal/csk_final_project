'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { ArrowUpRight } from "lucide-react";
import './home.css';

export default function HomePage() {
  const [showScrapbook, setShowScrapbook] = useState<boolean>(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleScrapbookComplete = (): void => {
    setShowScrapbook(false);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleProjectsClick = useCallback(() => {
    window.location.href = '/projects';
  }, []);

  const handleWritingClick = useCallback(() => {
    window.location.href = '/writing';
  }, []);

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  return (
    <>
      {/* Custom cursor */}
      {isHovering && (
        <div 
          className="custom-cursor"
          style={{
            left: mousePos.x + 10,
            top: mousePos.y - 10,
          }}
        >
          view &gt;
        </div>
      )}

      {/* Bio text container */}
      <div className="text-sm leading-relaxed space-y-4 pl-4 pt-10 font-footer max-w-[650px] mx-auto">
        <p className="text-xs font-light tracking-wide text-gray-500" style={{paddingLeft: 2, marginBottom: 5}}>
          marla tumenjargal 
        </p>

        <p className="hero-name">
          differentiating Kaggle image datasets!
        </p>

        <p>
          csk final project 2025. 
          data science + website. 
        </p>

      </div>

      {/* Separate hero section container */}
      <section className="hero-container mt-20 px-6">
      </section>
    </>
  );
}