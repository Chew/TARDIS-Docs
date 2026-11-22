import React, { useState, useEffect } from 'react';
import styles from "../css/slideshow.module.css";

export default function Slideshow({ children, interval = 3000 }) {
  const slides = React.Children.toArray(children);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // don't start a timer if there's only 1 slide or if the user is hovering
    if (slides.length <= 1 || isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, interval);
    // cleanup timer on unmount or when dependencies change
    return () => clearInterval(timer);
  }, [slides.length, interval, isPaused]);

  if (slides.length === 0) { return null; }

  return (
    <div 
      className={styles.slideshowContainer}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* using key={currentIndex} triggers the CSS fade animation on every slide change */}
      <div key={currentIndex} className={styles.slideContent}>
        {slides[currentIndex]}
      </div>
    </div>
  );
}
