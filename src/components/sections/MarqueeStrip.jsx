// src/components/sections/MarqueeStrip.jsx

import { MARQUEE_ITEMS } from "../../constants/testimonials.js";

export function MarqueeStrip() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="ls-marquee" aria-hidden="true">
      <div className="ls-marquee-inner">
        {doubled.map((item, i) => (
          <span key={i} className="ls-marquee-item">
            {item}<span className="ls-marquee-dot"/>
          </span>
        ))}
      </div>
    </div>
  );
}