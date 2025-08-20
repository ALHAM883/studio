import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <linearGradient
          id="logo-gradient"
          x1="50"
          y1="0"
          x2="50"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" stroke="url(#logo-gradient)" strokeWidth="4" />
      <path
        d="M35 65C35 55 40 50 50 50C60 50 65 55 65 65"
        stroke="hsl(var(--primary))"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="35" cy="40" r="5" fill="hsl(var(--primary))" />
      <circle cx="65" cy="40" r="5" fill="hsl(var(--primary))" />
    </svg>
  );
}
