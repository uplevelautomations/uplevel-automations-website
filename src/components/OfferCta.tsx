// Closing box on every content page (blog, answers, benchmarks, comparisons).
// Since 2026-12-09 (Roy): UpLevel sells nothing directly. No prices, no calls;
// the box only points to No Lead Left Behind (getnllb.com).
export default function OfferCta({ source }: { source: string }) {
  return (
    <div className="mt-16 bg-slate-900 rounded-2xl p-8 text-center">
      <p className="text-slate-400 text-sm uppercase tracking-widest mb-2">What I’m building now</p>
      <h2 className="text-3xl text-white mb-3">No Lead Left Behind</h2>
      <p className="text-slate-300 mb-6 max-w-xl mx-auto">
        For cleaning companies that pay for leads: every lead followed up by text from your own number until they
        book, say no or opt out.
      </p>
      <a
        href="https://getnllb.com"
        onClick={() => (window as any).dataLayer?.push({ event: 'nllb_click', click_source: source })}
        className="inline-block bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
      >
        Visit getnllb.com
      </a>
    </div>
  )
}
