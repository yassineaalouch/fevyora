/** Mention discrète : les photos studio ont été retouchées. */
export function PhotoNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[10px] leading-snug text-muted ${className}`}>
      Lumière et fond retouchés par IA.
    </p>
  );
}
