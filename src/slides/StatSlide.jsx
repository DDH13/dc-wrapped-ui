import React from "react";

export function StatSlide({ slide }) {
  return (
    <div className="slide-inner">
      <p className="pill">Volume</p>
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-subtitle">{slide.subtitle}</p>
      <div className="stat-grid">
        {slide.stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
      <p className="slide-footnote">{slide.footnote}</p>
    </div>
  );
}
