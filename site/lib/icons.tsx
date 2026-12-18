import type { SVGProps } from "react";

/**
 * The glyphs of the site's own chrome. The kit ships no icon dependency and neither
 * does its documentation: each is a 16px stroke drawing in `currentColor`.
 */
type Icon = (props: SVGProps<SVGSVGElement>) => React.JSX.Element;

const stroke = (path: React.ReactNode): Icon =>
  function IconGlyph(props) {
    return (
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        {...props}
      >
        {path}
      </svg>
    );
  };

export const SearchIcon = stroke(
  <>
    <circle cx="7" cy="7" r="4.25" />
    <path d="m10.25 10.25 3.25 3.25" />
  </>,
);

export const SunIcon = stroke(
  <>
    <circle cx="8" cy="8" r="2.75" />
    <path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
  </>,
);

export const MoonIcon = stroke(
  <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />,
);

export const PaletteIcon = stroke(
  <>
    <path d="M8 1.75a6.25 6.25 0 1 0 0 12.5c.9 0 1.4-.7 1.4-1.4 0-.9-.6-1.2-.6-1.9 0-.6.5-1.1 1.2-1.1h1.4a2.85 2.85 0 0 0 2.85-2.85C14.25 4.1 11.45 1.75 8 1.75Z" />
    <circle cx="5.2" cy="7" r=".6" fill="currentColor" />
    <circle cx="7.6" cy="4.8" r=".6" fill="currentColor" />
    <circle cx="10.6" cy="6" r=".6" fill="currentColor" />
  </>,
);

export const CopyIcon = stroke(
  <>
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
    <path d="M10.5 5.5v-1.5a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5" />
  </>,
);

export const CheckIcon = stroke(<path d="m3 8.5 3.25 3.25L13 5" />);

export const ArrowIcon = stroke(<path d="M3 8h10M9 4l4 4-4 4" />);

export const ExternalIcon = stroke(
  <path d="M6.5 3.5h-2a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-2M9.5 3.5h3v3M12.5 3.5 7.5 8.5" />,
);

export const GitHubIcon: Icon = (props) => (
  <svg
    viewBox="0 0 16 16"
    width="16"
    height="16"
    fill="currentColor"
    aria-hidden
    {...props}
  >
    <path d="M8 .2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.2c0 .21.15.46.55.38A8 8 0 0 0 8 .2Z" />
  </svg>
);

export const LogoMark: Icon = (props) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden {...props}>
    <rect width="24" height="24" rx="6" className="fill-accent" />
    <path
      d="M7.5 8v5a4.5 4.5 0 0 0 9 0V8"
      fill="none"
      className="stroke-accent-fg"
      strokeWidth="2.25"
      strokeLinecap="round"
    />
  </svg>
);
