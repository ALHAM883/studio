import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="158" height="29" viewBox="0 0 158 29" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <text fill="hsl(var(--primary))" style={{ whiteSpace: 'pre' }} fontFamily="Inter" fontSize="24" fontWeight="bold" letterSpacing="0em">
        <tspan x="-0.357422" y="23.0137">ZEN G</tspan>
      </text>
      <text fill="hsl(var(--foreground))" style={{ whiteSpace: 'pre' }} fontFamily="Inter" fontSize="24" fontWeight="bold" letterSpacing="0em">
        <tspan x="84.6299" y="23.0137">WORLD</tspan>
      </text>
    </svg>
  );
}
