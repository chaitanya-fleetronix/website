import type { SVGProps } from "react";
import type { IconName } from "@/types";

const paths: Record<IconName, React.ReactNode> = {
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="3.2" />
      <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <path d="M15.5 6.2a3.2 3.2 0 010 5.6" />
      <path d="M17 14.3c2.2.5 3.5 2.3 3.5 4.7" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 018 0v3" />
      <path d="M12 14.5v2.5" />
    </>
  ),
  scan: (
    <>
      <path d="M4 8V5.5A1.5 1.5 0 015.5 4H8M16 4h2.5A1.5 1.5 0 0120 5.5V8M20 16v2.5a1.5 1.5 0 01-1.5 1.5H16M8 20H5.5A1.5 1.5 0 014 18.5V16" />
      <path d="M4 12h16" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.5-6.5-11a6.5 6.5 0 0113 0c0 5.5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="M9 20h6M12 16.5V20" />
    </>
  ),
  bell: (
    <>
      <path d="M6.5 16.5V11a5.5 5.5 0 0111 0v5.5l1.5 1.5h-14l1.5-1.5z" />
      <path d="M10 20a2 2 0 004 0" />
    </>
  ),
  chart: (
    <>
      <path d="M5 19V13M12 19V6M19 19v-9" />
      <path d="M3.5 19.5h17" />
    </>
  ),
  box: (
    <>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.5v3h-7z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4l9 16H3l9-16z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  inspect: (
    <>
      <rect x="4.5" y="3.5" width="12" height="16" rx="1.5" />
      <path d="M8 8h5M8 11.5h5M8 15h2.5" />
      <circle cx="16.5" cy="16" r="2.8" />
      <path d="M18.6 18.1L21 20.5" />
    </>
  ),
  report: (
    <>
      <path d="M6 3.5h8.5L19 8v12.5H6z" />
      <path d="M14.5 3.5V8H19" />
      <path d="M9 16.5V13M12 16.5v-5M15 16.5v-3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3v5M15 3v5" />
      <path d="M6.5 8h11v3.5a5.5 5.5 0 01-11 0V8z" />
      <path d="M12 17v4" />
    </>
  ),
  ship: (
    <>
      <path d="M3.5 15.5l1.5-5h14l1.5 5" />
      <path d="M6 10.5V7h12v3.5M12 4v3" />
      <path d="M2.5 19c2 1.2 3.8 1.2 5.5 0 1.7 1.2 3.5 1.2 5.5 0 1.7 1.2 3.5 1.2 5.5 0 .9.5 1.7.8 2.5.8" />
    </>
  ),
  mine: (
    <>
      <path d="M3 20l5-9h8l5 9z" />
      <path d="M8.5 11l3.5-6 3.5 6" />
      <path d="M9.5 20l2.5-4 2.5 4" />
    </>
  ),
  laptop: (
    <>
      <rect x="4.5" y="5" width="15" height="10" rx="1.5" />
      <path d="M2.5 18.5h19" />
    </>
  ),
  tower: (
    <>
      <path d="M12 21V9" />
      <path d="M8.5 21l3.5-12 3.5 12" />
      <circle cx="12" cy="6" r="2" />
      <path d="M7.5 6a4.5 4.5 0 019 0M5 6a7 7 0 0114 0" />
    </>
  ),
  helmet: (
    <>
      <path d="M4 15a8 8 0 0116 0" />
      <path d="M2.5 15h19v2.5h-19z" />
      <path d="M12 7v-3M9.5 8l-1-2.5M14.5 8l1-2.5" />
    </>
  ),
  headset: (
    <>
      <path d="M4.5 13v-1a7.5 7.5 0 0115 0v1" />
      <rect x="3.5" y="12.5" width="4" height="6" rx="1.5" />
      <rect x="16.5" y="12.5" width="4" height="6" rx="1.5" />
      <path d="M18.5 18.5c0 1.7-1.5 2.5-3.5 2.5h-2" />
    </>
  ),
  building: (
    <>
      <path d="M4 20.5V5.5h9v15M13 9.5h7v11" />
      <path d="M7 8.5h3M7 12h3M7 15.5h3M16 13h1.5M16 16.5h1.5" />
      <path d="M2.5 20.5h19" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  map: (
    <>
      <path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z" />
      <path d="M9 4.5v13M15 6.5v13" />
    </>
  ),
  quote: (
    <>
      <path d="M6 15.5c0-4 2-6.5 5-7.5M6 15.5a2.5 2.5 0 105 0v-1H8.5" />
      <path d="M13 15.5c0-4 2-6.5 5-7.5M13 15.5a2.5 2.5 0 105 0v-1h-2.5" />
    </>
  ),
  "arrow-right": (
    <>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4l9 16H3l9-16z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12M18 6L6 18" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  size?: number;
  /** Provide when the icon carries meaning on its own. */
  title?: string;
}

export function Icon({ name, size = 20, title, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      className={className}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
