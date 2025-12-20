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
