type MarkProps = {
  /** Upper leaf colour */
  top?: string;
  /** Lower leaf colour */
  bottom?: string;
  className?: string;
  title?: string;
  style?: React.CSSProperties;
};

/** The Farm Out leaf mark, inlined so both leaf colours can be set. */
export function Mark({ top = "#F5F2ED", bottom = "#869485", className, title, style }: MarkProps) {
  return (
    <svg
      viewBox="-0.7 0 77.6 100"
      className={className}
      style={style}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path
        fill={top}
        d="M 0.97 51.79 C 0.08 28.57 9.01 3.57 32.22 0.36 L 76.87 0 C 71.51 12.5 62.58 22.32 44.72 24.11 C 25.08 25.89 10.79 31.25 0.97 51.79 Z"
      />
      <path
        fill={bottom}
        d="M 0.08 100 C -0.63 71.43 2.94 39.64 29.54 35 L 69.72 34.29 C 66.15 50 57.22 59.82 35.79 61.61 C 22.4 62.86 18.83 71.43 17.94 82.14 C 17.4 90.18 10.79 96.43 0.08 100 Z"
      />
    </svg>
  );
}

export const markColors = {
  green900: "#122423",
  green800: "#1B3331",
  sage300: "#A3AFA2",
  sage500: "#869485",
  sand100: "#F5F2ED",
};
