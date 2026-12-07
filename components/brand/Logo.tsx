import Image from "next/image";

type LogoProps = {
  variant?: "reversed" | "color";
  height?: number;
  className?: string;
};

/** Horizontal logo artwork. The wordmark is never retyped in a font. */
export function Logo({ variant = "reversed", height = 28, className }: LogoProps) {
  const src =
    variant === "reversed"
      ? "/brand/farmout-logo-horizontal-reversed-tight.svg"
      : "/brand/farmout-logo-horizontal-color-tight.svg";
  const width = Math.round((height * 438.87) / 100);
  return <Image src={src} alt="Farm Out" width={width} height={height} className={className} priority />;
}
