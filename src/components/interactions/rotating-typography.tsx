
"use client";

import { useId } from "react";

const phrases = [
  "DESIGN",
  "DEVELOP",
  "CREATE",
  "INNOVATE",
  "BUILD",
  "ENGINEER",
];

export default function RotatingTypography() {
  const id = useId().replace(/:/g, "");
  const pathId = `typography-circle-${id}`;

  return (
    <div
      aria-label={phrases.join(" ✦ ")}
      role="img"
      className="rotating-typography"
    >
      <svg
        viewBox="0 0 300 300"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 150,150 m -128,0 a 128,128 0 1,1 256,0 a 128,128 0 1,1 -256,0"
          />
        </defs>

        {/* INNER CIRCLE */}
        <circle
          cx="150"
          cy="150"
          r="88"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.15"
          strokeWidth="0.7"
        />

        {/* OUTER DOTTED CIRCLE */}
        <circle
          cx="150"
          cy="150"
          r="112"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="0.7"
          strokeDasharray="2 5"
        />


{/* PRECISION RADIAL TICKS — OUTER CIRCLE */}
<g opacity="0.35">
  {Array.from({ length: 72 }, (_, index) => {
    const isMajor = index % 6 === 0;

    return (
      <line
        key={`tick-${index}`}
        x1="150"
y1={isMajor ? "2" : "5"}
x2="150"
y2="15"
        stroke="currentColor"
        strokeWidth={isMajor ? "1.1" : "0.6"}
        transform={`rotate(${index * 5} 150 150)`}
      />
    );
  })}
</g>



        {/* ROTATING WORDS */}
        <g className="rotating-typography-track">
          {phrases.map((word, index) => (
            <text
              key={word}
              fill="currentColor"
              fontSize="10"
              fontWeight="500"
              letterSpacing="1.5"
            >
              <textPath
                href={`#${pathId}`}
                startOffset={`${((index + 0.5) / phrases.length) * 100}%`}
                textAnchor="middle"
              >
                {`• ${word} •`}
              </textPath>
            </text>
          ))}

          {/* SYMBOLS BETWEEN WORD GROUPS */}
          {phrases.map((_, index) => (
            <text
              key={`separator-${index}`}
              fill="currentColor"
              fontSize="10"
              fontWeight="600"
              textAnchor="middle"
            >
              <textPath
                href={`#${pathId}`}
                startOffset={`${(index / phrases.length) * 100}%`}
                textAnchor="middle"
              >
                ✦
              </textPath>
            </text>
          ))}
        </g>

        {/* CENTRE DETAIL */}
        <circle
          cx="150"
          cy="150"
          r="3"
          fill="currentColor"
        />

        <circle
          cx="150"
          cy="150"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="0.7"
        />
      </svg>

      <span className="sr-only">
        {phrases.join(" ✦ ")}.
      </span>
    </div>
  );
}
