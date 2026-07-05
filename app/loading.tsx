export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950 text-white">
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-20 w-20 rounded-full border border-white/15 bg-white/5 p-3 shadow-glow backdrop-blur">
          <div className="absolute inset-2 rounded-full border border-gold/40" />
          <div className="h-full w-full animate-spin rounded-full border-2 border-gold border-t-transparent" />
        </div>
        <div className="text-center">
          <p className="font-serif text-3xl tracking-[0.3em] text-white">SHRIMP TIME</p>
          <p className="mt-2 text-sm uppercase tracking-[0.35em] text-white/60">Loading experience</p>
        </div>
      </div>
    </div>
  );
}
