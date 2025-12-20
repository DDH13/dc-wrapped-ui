import React from "react";

export function ThemesSlide({ slide }) {
  return (
    <div className="slide-inner">
      <p className="pill">Themes</p>
      <h2 className="slide-title">{slide.title}</h2>
      <p className="slide-subtitle">{slide.subtitle}</p>
      <div className="theme-list">
        {slide.themes.map((t, idx) => (
          <div key={t.name} className="theme-row">
            <div className="theme-rank">#{idx + 1}</div>
            <div className="theme-main">
              <div className="theme-name">{t.name}</div>
              <div className="theme-bar">
                <div
                  className="theme-bar-fill"
                  style={{ width: `${t.score}%` }}
                />
              </div>
            </div>
            <div className="theme-score">{t.score}</div>
          </div>
        ))}
      </div>
      <p className="slide-footnote">{slide.footnote}</p>
    </div>
  );
}
