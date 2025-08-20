import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="40"
      height="48"
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient id="logo-gradient-1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F56565" />
          <stop offset="100%" stopColor="#F6E05E" />
        </linearGradient>
        <linearGradient id="logo-gradient-2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#63B3ED" />
          <stop offset="100%" stopColor="#4FD1C5" />
        </linearGradient>
      </defs>
      <path
        d="M50 0 L100 60 L50 120 L0 60 Z M15 60 L50 95 L85 60 L50 25 Z"
        fill="url(#logo-gradient-1)"
        transform="rotate(-15 50 60)"
      />
       <path
        d="M 95,50 C 90,65 80,75 70,70 L 50,85 L 75,105 C 85,95 95,80 95,70 Z"
        fill="url(#logo-gradient-2)"
        opacity="0.9"
        transform="rotate(-15 50 60)"
      />
    </svg>
  );
}
