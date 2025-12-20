import React from "react";

export function PersonalitySlide({ slide }) {
  return (
    <div className="slide-inner">
      <p className="pill">Personality</p>
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-subtitle">{slide.subtitle}</p>
      <p className="personality-line">{slide.personalityLine}</p>
      <p className="personality-extra">{slide.extraLine}</p>
    </div>
  );
}
