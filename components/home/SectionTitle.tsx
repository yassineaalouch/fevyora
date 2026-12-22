export function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-4 text-ink">
      <span className="h-px w-8 bg-ink/25 sm:w-14" aria-hidden="true" />
      <h2 id={id} className="text-[12px] font-medium tracking-[0.34em] uppercase sm:text-[13px]">
        {children}
      </h2>
      <span className="h-px w-8 bg-ink/25 sm:w-14" aria-hidden="true" />
    </div>
  );
}
