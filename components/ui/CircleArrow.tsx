import { LuArrowRight } from "react-icons/lu";

export function CircleArrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-current transition-transform duration-300 ease-brand group-hover:translate-x-1 ${className}`}
    >
      <LuArrowRight size={18} strokeWidth={1.5} />
    </span>
  );
}
