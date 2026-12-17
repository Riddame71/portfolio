/**
 * Placeholder for a case study while its content streams in during a client
 * navigation. It mirrors the hero layout so nothing jumps when content lands.
 * Direct visits never see it: every study is prerendered.
 */
export function CaseStudySkeleton() {
  return (
    <div role="status" className="min-h-[110vh]">
      <span className="sr-only">Loading case study…</span>
      <div aria-hidden className="motion-safe:animate-pulse">
        <div className="mx-auto w-full max-w-6xl px-5 pt-32 sm:px-8 md:pt-40">
          <div className="h-6 w-24 rounded-full bg-white/[0.06]" />
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <div className="h-3 w-80 max-w-full rounded-full bg-white/[0.06]" />
              <div className="mt-6 h-[clamp(2.6rem,7.6vw,5.6rem)] w-4/5 max-w-[640px] rounded-[20px] bg-white/[0.07]" />
              <div className="mt-8 h-6 w-full max-w-2xl rounded-full bg-white/[0.05]" />
              <div className="mt-3 h-6 w-2/3 max-w-xl rounded-full bg-white/[0.05]" />
              <div className="glass-subtle mt-8 h-[92px] max-w-2xl rounded-2xl" />
            </div>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex h-[96px] flex-col gap-2.5 bg-[#090b11]/90 p-5">
                  <span className="h-2 w-14 rounded-full bg-white/[0.07]" />
                  <span className="h-3 w-28 rounded-full bg-white/[0.09]" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto mt-14 w-full max-w-6xl px-5 sm:px-8">
          <div className="glass rounded-[34px] p-2">
            <div className="aspect-[16/10] rounded-[28px] bg-white/[0.025]" />
          </div>
        </div>
      </div>
    </div>
  );
}
