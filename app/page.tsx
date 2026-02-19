import SearchBar from "@/components/SearchBar";

export default function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center py-20">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-[rgba(0,255,65,0.5)] text-xs tracking-[0.3em] uppercase mb-4">
          [ POLYMARKET ANALYTICS ]
        </p>
        <h1 className="text-5xl md:text-6xl font-bold tracking-[0.15em] neon-text mb-2 cursor-blink">
          POLYTRACK
        </h1>
        <p className="text-[#00b8b8] text-sm tracking-widest mt-4 uppercase">
          Track any wallet — positions, trades, PnL
        </p>
      </div>

      {/* Search */}
      <SearchBar />

      {/* Example addresses */}
      <div className="mt-12 text-center">
        <p className="text-[rgba(0,255,65,0.3)] text-xs uppercase tracking-widest mb-3">
          Example proxy addresses
        </p>
        <div className="flex flex-col gap-2">
          {[
            "0x0a80c55c45941f89a77b69b2acfde25e9c9f63ab",
            "0xd91e80cf2e7be2e162c6513ced06f1dd0da35296",
          ].map((addr) => (
            <a
              key={addr}
              href={`/${addr}`}
              className="text-[rgba(0,255,65,0.45)] hover:text-[#00ff41] text-xs font-mono transition-colors hover:underline"
            >
              {addr}
            </a>
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div className="mt-16 border-t border-[rgba(0,255,65,0.1)] pt-8 text-center max-w-lg">
        <p className="text-[rgba(0,255,65,0.25)] text-xs leading-relaxed">
          Data sourced from Polymarket public API. No auth required.
          <br />
          All data is read-only. Not financial advice.
        </p>
      </div>
    </div>
  );
}
