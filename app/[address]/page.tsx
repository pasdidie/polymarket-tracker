import { notFound } from "next/navigation";
import StatsCards from "@/components/StatsCards";
import PositionsTable from "@/components/PositionsTable";
import TradesTable from "@/components/TradesTable";
import { computeStats, Position, Trade, PortfolioValue } from "@/lib/polymarket";

interface Props {
  params: Promise<{ address: string }>;
}

async function fetchData(address: string) {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

  const [posRes, tradesRes, valueRes] = await Promise.allSettled([
    fetch(`${base}/api/positions?address=${address}`, { cache: "no-store" }),
    fetch(`${base}/api/trades?address=${address}&limit=500`, { cache: "no-store" }),
    fetch(`${base}/api/value?address=${address}`, { cache: "no-store" }),
  ]);

  const positions: Position[] = posRes.status === "fulfilled" && posRes.value.ok
    ? await posRes.value.json()
    : [];

  const trades: Trade[] = tradesRes.status === "fulfilled" && tradesRes.value.ok
    ? await tradesRes.value.json()
    : [];

  let valueData: PortfolioValue | null = null;
  if (valueRes.status === "fulfilled" && valueRes.value.ok) {
    const raw = await valueRes.value.json();
    // API may return array or object
    valueData = Array.isArray(raw) ? raw[0] ?? null : raw;
  }

  return { positions, trades, valueData };
}

export default async function DashboardPage({ params }: Props) {
  const { address } = await params;

  // Validate address format
  if (!/^0x[0-9a-fA-F]{40}$/i.test(address)) {
    notFound();
  }

  const { positions, trades, valueData } = await fetchData(address);
  const stats = computeStats(positions, valueData);

  const shortAddr = `${address.slice(0, 6)}...${address.slice(-4)}`;

  return (
    <div className="flex flex-col gap-10">
      {/* Header */}
      <div>
        <p className="text-[rgba(0,255,65,0.4)] text-xs tracking-[0.2em] uppercase mb-1">
          Wallet Dashboard
        </p>
        <h1 className="text-2xl font-bold tracking-wider neon-text-sm">
          {shortAddr}
        </h1>
        <p className="text-[rgba(0,255,65,0.35)] text-xs mt-1 font-mono break-all">
          {address}
        </p>
        <a
          href={`https://polymarket.com/profile/${address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-2 text-[#00b8b8] text-xs hover:text-[#00ff41] transition-colors underline"
        >
          View on Polymarket ↗
        </a>
      </div>

      {/* Stats */}
      <section>
        <SectionLabel>[ PORTFOLIO STATS ]</SectionLabel>
        <StatsCards stats={stats} />
      </section>

      {/* Open Positions */}
      <section>
        <SectionLabel>[ OPEN POSITIONS ]</SectionLabel>
        <PositionsTable positions={positions} />
      </section>

      {/* Trade History */}
      <section>
        <SectionLabel>[ TRADE HISTORY ]</SectionLabel>
        <TradesTable trades={trades} />
      </section>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[rgba(0,255,65,0.4)] text-xs tracking-[0.25em] uppercase mb-4">
      {children}
    </p>
  );
}
