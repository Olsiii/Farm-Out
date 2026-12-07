import { PixelReveal } from "@/components/motion/PixelReveal";

type PhotoPlaceholderProps = {
  label: string;
  tone?: "green" | "sand";
  className?: string;
  /** bg class of the ground around it, used by the pixel reveal. */
  cover?: string;
};

/** Dotted halftone block standing in for a real photo, with a visible label and a pixel reveal. */
export function PhotoPlaceholder({ label, tone = "green", className = "", cover }: PhotoPlaceholderProps) {
  const green = tone === "green";
  return (
    <div className={`relative overflow-hidden ${green ? "halftone" : "halftone-sand"} ${className}`} role="img" aria-label={label}>
      <span
        className={`absolute bottom-4 left-4 z-10 rounded px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] ${
          green ? "border border-green-800 bg-green-900 text-sage-300" : "border border-sand-200 bg-sand-100 text-sage-700"
        }`}
      >
        {label}
      </span>
      <PixelReveal cover={cover ?? (green ? "bg-green-900" : "bg-sand-200")} />
    </div>
  );
}
