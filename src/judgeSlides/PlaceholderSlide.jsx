import React from 'react';

// Placeholder slide for judge flow
// TODO: Replace with actual judge slide components

export function PlaceholderSlide({ slide }) {
  return (
    <div className="slide-inner">
      <h2>Judge Slide Placeholder</h2>
      <p>Slide ID: {slide.id}</p>
      <p>Type: {slide.type}</p>
    </div>
  );
}

export function PlaceholderSlideBackground() {
  return null;
}
