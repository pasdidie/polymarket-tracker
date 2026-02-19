"use client";

import { WalletStats, formatUSD, formatPct } from "@/lib/polymarket";

interface Props {
  stats: WalletStats;
}

interface CardProps {
  label: string;
  value: string;
  sub?: string;
  positive?: boolean | null;
}

function StatCard({ label, value, sub, positive }: CardProps) {
  const valueColor =
    positive === null || positive === undefined
      ? "text-[#00ff41]"
      : positive
      ? "text-[#00ff41]"
      : "text-[#ff4141]";

  return (
    <div className="neon-card animate-neon-pulse p-5 flex flex-col gap-2">
      <p className="text-[0.65rem] tracking-[0.15em] uppercase text-[rgba(0,255,65,0.5)]">
        {label}
      </p>
      <p className={`text-2xl font-bold tracking-wide ${valueColor}`}>{value}</p>
      {sub && (
        <p
          className={`text-xs ${
            positive === null || positive === undefined
              ? "text-[rgba(0,255,65,0.5)]"
              : positive
              ? "text-[rgba(0,255,65,0.6)]"
              : "text-[rgba(255,65,65,0.7)]"
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export default function StatsCards({ stats }: Props) {
  const pnlPositive = stats.totalPnl >= 0;
  const winRateColor = stats.winRate >= 50 ? true : false;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Portfolio Value"
        value={formatUSD(stats.totalValue)}
        positive={null}
      />
      <StatCard
        label="Total PnL"
        value={formatUSD(stats.totalPnl)}
        sub={formatPct(stats.totalPnlPercent)}
        positive={pnlPositive}
      />
      <StatCard
        label="Win Rate"
        value={`${stats.winRate.toFixed(1)}%`}
        sub={`on open positions`}
        positive={winRateColor}
      />
      <StatCard
        label="Open Positions"
        value={String(stats.openPositions)}
        sub={`Unrealized: ${formatUSD(stats.unrealizedPnl)}`}
        positive={stats.unrealizedPnl >= 0 ? true : false}
      />
    </div>
  );
}
