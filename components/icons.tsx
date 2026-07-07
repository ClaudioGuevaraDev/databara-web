import type { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24} {...props}>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.05.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.29 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24} {...props}>
      <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.9l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.94L12 2.5z" />
    </svg>
  );
}

export function WindowsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24} {...props}>
      <path d="M3 5.6l7.2-1v7.1H3V5.6zm0 12.8l7.2 1v-7H3v6zm8.2 1.2L21 21V12.6h-9.8v7zm0-15.6v7.1H21V3l-9.8 1z" />
    </svg>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24} {...props}>
      <path d="M16.36 12.57c-.02-2.18 1.78-3.23 1.86-3.28-1.01-1.48-2.59-1.68-3.15-1.7-1.34-.13-2.62.79-3.3.79-.68 0-1.73-.77-2.85-.75-1.47.02-2.82.85-3.58 2.17-1.53 2.65-.39 6.57 1.1 8.72.73 1.05 1.6 2.23 2.74 2.19 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.83-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.33-3.49zM14.2 6.1c.6-.73 1-1.74.89-2.75-.86.03-1.91.57-2.53 1.3-.56.64-1.05 1.67-.92 2.65.96.07 1.95-.49 2.56-1.2z" />
    </svg>
  );
}

export function LinuxIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={24} height={24} {...props}>
      <path d="M12 2c-1.9 0-3.2 1.6-3.2 3.7 0 1 .1 1.9.1 2.7 0 .8-.7 1.6-1.4 2.6C6.6 12.3 5.7 13.7 5.7 15c0 .6-.4 1-.9 1.5-.5.5-1 1.1-1 1.9 0 .4.2.7.6.8.6.2 1.5.2 2.2.6.6.3 1 .8 1.8.9.2 0 .4 0 .6-.1.5-.2.8-.7 1.3-1 .4-.2.9-.2 1.4-.2s1 0 1.4.2c.5.3.8.8 1.3 1 .2.1.4.1.6.1.8-.1 1.2-.6 1.8-.9.7-.4 1.6-.4 2.2-.6.4-.1.6-.4.6-.8 0-.8-.5-1.4-1-1.9-.5-.5-.9-.9-.9-1.5 0-1.3-.9-2.7-1.8-4-.7-1-1.4-1.8-1.4-2.6 0-.8.1-1.7.1-2.7C15.2 3.6 13.9 2 12 2zm-1.4 4c.4 0 .7.4.7.9s-.3.9-.7.9-.7-.4-.7-.9.3-.9.7-.9zm2.8 0c.4 0 .7.4.7.9s-.3.9-.7.9-.7-.4-.7-.9.3-.9.7-.9z" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" />
    </svg>
  );
}

const featureIcons: Record<string, ReactElement> = {
  database: (
    <path d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
  ),
  tree: <path d="M5 4h6v4H5V4zm8 6h6v4h-6v-4zm0 6h6v4h-6v-4zM8 8v10m0-5h5" />,
  code: <path d="M9 8l-4 4 4 4m6-8l4 4-4 4" />,
  rows: <path d="M3 5h18M3 12h18M3 19h18" />,
  tabs: <path d="M4 7h6v13H4V7zm10-3h6v16h-6V4z" />,
  export: (
    <path d="M12 15V3m0 0L8 7m4-4l4 4M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  ),
  backup: (
    <path d="M5 3h11l3 3v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm3 0v5h7M8 13h8v6H8z" />
  ),
  sync: (
    <path d="M4 9a8 8 0 0 1 13-3l3 3m0-4v4h-4M20 15a8 8 0 0 1-13 3l-3-3m0 4v-4h4" />
  ),
  keyboard: (
    <path d="M3 6h18a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm3 4h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" />
  ),
  shield: <path d="M12 3l8 3v6c0 4-3.5 7.5-8 9-4.5-1.5-8-5-8-9V6l8-3zm-2.5 9l2 2 3.5-4" />,
  globe: (
    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 0c2.6 2.4 2.6 15.6 0 18m0-18c-2.6 2.4-2.6 15.6 0 18M3 12h18" />
  ),
  devices: <path d="M3 5h13v8H3V5zm0 12h13M18 9h3v8h-3V9z" />,
};

export function FeatureIcon({ name, ...props }: { name: string } & IconProps) {
  return (
    <svg {...base} {...props}>
      {featureIcons[name] ?? featureIcons.code}
    </svg>
  );
}

// Simplified, brand-colored engine marks (white emblem on a brand-tinted tile).
// These are recognizable placeholders — swap in official brand SVGs when available.
const engineLogos: Record<string, { color: string; mark: ReactElement }> = {
  postgres: {
    color: "#4A7FA8",
    mark: (
      <>
        <path
          fill="#fff"
          d="M16.6 7.9C15.7 6.7 14 6 12 6 8.7 6 6 8.1 6 10.9c0 1.4.6 2.6 1.6 3.5v2.3c0 .3.2.5.5.5h1.3c.3 0 .5-.2.5-.5v-.8c.6.2 1.2.3 1.9.3.3 0 .6 0 .9-.1v.6c0 .3.2.5.5.5h1.3c.3 0 .5-.2.5-.5v-1.3c.5-.4 1-.9 1.3-1.5.9.1 1.5-.4 1.7-1.1.2-.7-.1-1.6-.7-2 .1-.6-.1-1.2-.6-1.5-.4-.2-.9-.2-1.3 0z"
        />
        <circle cx="13.9" cy="10.1" r=".85" fill="#4A7FA8" />
      </>
    ),
  },
  mysql: {
    color: "#11829E",
    mark: (
      <path
        fill="#fff"
        d="M4 10.2c3-.9 5.9-.4 7.9 1.1 1-1.9 2.9-3.3 5.4-3.3-.5 1.1-.4 2.2.2 3 .8 1.1.7 2.7-.3 3.8-1.3 1.5-3.3 2.3-5.5 2.3-2.9 0-5.5-1.6-6.6-4.2.9.2 1.8.2 2.7-.1C6 14.7 4.7 13.6 4 12z"
      />
    ),
  },
  mariadb: {
    color: "#B9825E",
    mark: (
      <path
        fill="#fff"
        d="M18.7 8.1c-.4 0-.7.3-1.1.8-.6.8-1.4 1.6-2.6 1.9-1 .3-1.7.6-2.4 1.2-.6.5-1 1.2-1.5 1.9-.5.6-1 .9-1.9.9-1.7 0-2.5-1-3.2-1-.3 0-.5.2-.5.5 0 .9 1.4 2.1 3.5 2.1 1.5 0 2.6-.4 3.6-.9 1.3-.7 2.2-1.6 3.4-2.2.9-.5 1.6-.8 2.1-1.6.5-.7.6-1.6.6-2.6 0-.6-.2-1-.5-1-.5 0-.6.6-1 .6-.2 0-.3-.2-.3-.4 0-.3.3-.5.3-.7z"
      />
    ),
  },
  sqlite: {
    color: "#2C82B8",
    mark: (
      <path
        fill="#fff"
        d="M18 5c-4 0-9 2.9-11 7.9-.6 1.5-.9 3-.9 4.2L4.6 18.7a.7.7 0 0 0 1 1l1.5-1.5c1.3 0 2.8-.3 4.3-.9C16.4 15.3 19 10.3 19 6a1 1 0 0 0-1-1zm-3.6 4.4-4.2 4.2"
      />
    ),
  },
  mssql: {
    color: "#C6413A",
    mark: (
      <>
        <path
          fill="#fff"
          d="M12 5c3.3 0 6 1 6 2.3v9.4C18 18 15.3 19 12 19s-6-1-6-2.3V7.3C6 6 8.7 5 12 5z"
        />
        <path
          fill="none"
          stroke="#C6413A"
          strokeWidth="1"
          d="M18 7.5c0 1.3-2.7 2.3-6 2.3S6 8.8 6 7.5M18 12c0 1.3-2.7 2.3-6 2.3S6 13.3 6 12"
        />
      </>
    ),
  },
};

export function EngineLogo({ name, ...props }: { name: string } & IconProps) {
  const engine = engineLogos[name] ?? engineLogos.postgres;
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} {...props}>
      <rect x="0" y="0" width="24" height="24" rx="6" fill={engine.color} />
      {engine.mark}
    </svg>
  );
}
