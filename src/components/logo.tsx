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
        <linearGradient id="logo-gradient-1" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop stopColor="#F87171" />
          <stop offset="1" stopColor="#A7F3D0" />
        </linearGradient>
        <linearGradient id="logo-gradient-2" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop stopColor="#A78BFA" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <path
        d="M50 0 L95 45 C85 55, 75 65, 70 70 L50 90 L5 45 Z"
        fill="url(#logo-gradient-1)"
      />
      <path
        d="M50 0 L95 45 C90 60, 80 70, 70 70 C 60 90, 50 120, 50 120 L50 90 Z"
        fill="url(#logo-gradient-2)"
      />
    </svg>
  );
}
