import React from "react";

export function ClosingSlide({ slide }) {
  return (
    <div className="slide-inner slide-center">
      <p className="pill">That&apos;s a wrap</p>
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-subtitle">{slide.subtitle}</p>
      <button className="primary-button large">
        {slide.ctaText}
      </button>
    </div>
  );
}
