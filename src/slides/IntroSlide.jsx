import React from "react";

export function IntroSlide({ slide }) {
  return (
    <div className="slide-inner">
      <p className="pill">Overview</p>
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-subtitle">{slide.subtitle}</p>
      <p className="slide-highlight">{slide.highlight}</p>
      <p className="slide-footnote">{slide.footnote}</p>
    </div>
  );
}

export function IntroSlideBackground() {
  return (
    <div className="slide-bg-decorations">
      {/* Microphone SVG */}
      <svg className="decoration-microphone" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="20" width="20" height="35" rx="10" fill="#991b1b" opacity="0.3"/>
        <line x1="50" y1="55" x2="50" y2="75" stroke="#dc2626" strokeWidth="3" opacity="0.3"/>
        <path d="M 35 75 Q 50 85 65 75" stroke="#dc2626" strokeWidth="3" fill="none" opacity="0.3"/>
        <line x1="50" y1="85" x2="50" y2="95" stroke="#dc2626" strokeWidth="3" opacity="0.3"/>
        <rect x="40" y="95" width="20" height="5" fill="#991b1b" opacity="0.3"/>
        <circle cx="50" y="30" r="3" fill="#fca5a5" opacity="0.4"/>
        <circle cx="50" y="40" r="3" fill="#fca5a5" opacity="0.4"/>
        <circle cx="50" y="50" r="3" fill="#fca5a5" opacity="0.4"/>
      </svg>
      
      {/* Star sparkles */}
      <svg className="decoration-star-1" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 5 L28 22 L45 25 L28 28 L25 45 L22 28 L5 25 L22 22 Z" fill="#fca5a5" opacity="0.4"/>
      </svg>
      
      <svg className="decoration-star-2" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25 10 L27 23 L40 25 L27 27 L25 40 L23 27 L10 25 L23 23 Z" fill="#dc2626" opacity="0.3"/>
      </svg>
    </div>
  );
}
