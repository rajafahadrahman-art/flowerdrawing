type IconProps = {
  className?: string;
};

export function ArrowIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3 8h9M8 3.5 12.5 8 8 12.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DownloadIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 2.5v8M4.5 8 8 11.5 11.5 8M3 13.5h10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PrintIcon({ className = "" }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.5 5V2.5h7V5M4.5 11.5H3A1.5 1.5 0 0 1 1.5 10V7A1.5 1.5 0 0 1 3 5.5h10A1.5 1.5 0 0 1 14.5 7v3A1.5 1.5 0 0 1 13 11.5h-1.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="4.5"
        y="9.5"
        width="7"
        height="4"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

type ShapeIconProps = IconProps & {
  name: "shape" | "proportion" | "overlap" | "line" | "texture" | "shadow";
};

const shapePaths: Record<ShapeIconProps["name"], string> = {
  shape:
    "M8 2 14 6 8 14 2 6 8 2ZM2 6h12M8 2 5.4 6 8 14M8 2l2.6 4L8 14",
  proportion: "M3.5 13V8M8 13V3.5M12.5 13V6",
  overlap:
    "M6 4.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm4 0a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z",
  line: "M11.3 2.7a1.4 1.4 0 0 1 2 0l.2.2a1.4 1.4 0 0 1 0 2L6.2 12.2 3 13l.8-3.2 7.5-7.1ZM9.8 4.2l2 2",
  texture:
    "M5.5 3.5h.01M9 3h.01M12 5h.01M3.5 6.5h.01M7 7h.01M10.5 8.5h.01M5 10.5h.01M8.5 11.5h.01M12 12h.01M6.5 13.5h.01",
  shadow: "M5 2.5h2.5a5.5 5.5 0 0 1 0 11H5v-11Z",
};

export function ShapeConceptIcon({ name, className = "" }: ShapeIconProps) {
  return (
    <svg
      className={className}
      width="34"
      height="34"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {name === "shadow" ? (
        <path
          d="M7.5 2.5a5.5 5.5 0 0 1 0 11v-11Z"
          fill="currentColor"
          stroke="none"
        />
      ) : null}
      <path
        d={shapePaths[name]}
        stroke="currentColor"
        strokeWidth={name === "proportion" ? 1.9 : 1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
