/** Label that rolls up to a copy of itself on hover of the closest `.btn` / `.roll-host`. */
export function RollText({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}
