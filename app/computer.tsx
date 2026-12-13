"use client";

import Image from "next/image";
import { useState } from "react";

const faces = [
  <g key="smile">
    <path className="eyes" d="M4 2h2v4H4zm8 0h2v4h-2z" />
    <path d="M2 8h2v2H2zm12 0h2v2h-2zM4 10h2v1.5H4zm8 0h2v1.5h-2zm-6 1.5h6V13H6z" />
  </g>,
  <path key="heart" d="M4 2h4v2h2V2h4v2h2v4h-2v2h-2v2h-2v2H8v-2H6v-2H4V8H2V4h2z" />,
  <path key="terminal" d="M2 3h2v2H2zm2 2h2v2H4zm2 2h2v2H6zM4 9h2v2H4zm-2 2h2v2H2zm7 0h7v2H9z" />,
  <g key="sleep">
    <path d="M2 6h5v1.5H2zm9 0h5v1.5h-5zM8 10h2v2H8z" />
    <path d="M12 0h4v1h-1v1h-1v1h2v1h-4V3h1V2h1V1h-2z" />
  </g>,
];

export function Computer() {
  const [index, setIndex] = useState(0);
  return (
    <div className="illustration">
      <button className="computer" aria-label="Change the computer’s expression"
        onClick={() => setIndex((index + 1) % faces.length)}>
        <Image src="/computer.webp" alt="" width={1254} height={1254} unoptimized preload />
        <svg key={index} className="face" viewBox="0 0 18 15" aria-hidden="true">{faces[index]}</svg>
        <span className="hint" aria-hidden="true">Click me!
          <svg viewBox="0 0 70 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M64 4C64 27 44 40 6 33m10-7L5 33l10 10"/>
          </svg>
        </span>
      </button>
    </div>
  );
}
