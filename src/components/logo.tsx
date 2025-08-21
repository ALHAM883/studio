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
        <linearGradient id="grad1" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#84CC16" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>
        <linearGradient id="grad2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path
        d="M50 2 L98 50 L50 98 L2 50 Z"
        fill="transparent"
        stroke="transparent"
      />
      <path
        d="M50,10 L90,50 L50,90 L10,50 L50,10 Z"
        fill="transparent"
        stroke="transparent"
      />
      <path
        d="M12 50 L50 88 L50 65 C50 50 58 42 70 42 C70 42 70 42 70 42 L88 25 L50 12 L12 50Z"
        fill="url(#grad1)"
      />
      <path
        d="M88 50 L50 12 L50 35 C50 50 42 58 30 58 C30 58 30 58 30 58 L12 75 L50 88 L88 50Z"
        fill="url(#grad2)"
      />
    </svg>
  );
}
