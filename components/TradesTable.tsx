"use client";

import { useState, useMemo } from "react";
import { Trade, formatUSD, formatDate, shortHash } from "@/lib/polymarket";

interface Props {
  trades: Trade[];
}

const PAGE_SIZE = 50;

export default function TradesTable({ trades }: Props) {
  const [filter, setFilter] = useState<"ALL" | "BUY" | "SELL">("ALL");
  const [page, setPage] = useState(0);

  const filtered = useMemo(
    () => (filter === "ALL" ? trades : trades.filter((t) => t.side === filter)),
    [trades, filter]
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  function changeFilter(f: "ALL" | "BUY" | "SELL") {
    setFilter(f);
    setPage(0);
  }

  if (trades.length === 0) {
    return (
      <div className="neon-card p-6 text-center text-[rgba(0,255,65,0.4)] text-sm">
        No trades found.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex items-center gap-2">
        {(["ALL", "BUY", "SELL"] as const).map((f) => (
          <button
            key={f}
            onClick={() => changeFilter(f)}
            className={`px-3 py-1 text-xs tracking-widest border transition-all ${
              filter === f
                ? f === "SELL"
                  ? "border-[#ff4141] text-[#ff4141] bg-[rgba(255,65,65,0.1)]"
                  : "border-[#00ff41] text-[#00ff41] bg-[rgba(0,255,65,0.1)]"
                : "border-[rgba(0,255,65,0.2)] text-[rgba(0,255,65,0.4)] hover:border-[rgba(0,255,65,0.5)] hover:text-[rgba(0,255,65,0.7)]"
            }`}
          >
            {f}
          </button>
        ))}
        <span className="ml-auto text-xs text-[rgba(0,255,65,0.4)]">
          {filtered.length} trades
        </span>
      </div>

      {/* Table */}
      <div className="neon-card overflow-x-auto">
        <table className="neon-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Market</th>
              <th>Outcome</th>
              <th>Side</th>
              <th>Size</th>
              <th>Price</th>
              <th>Value</th>
              <th>Tx</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((trade) => {
              const isBuy = trade.side === "BUY";
              return (
                <tr key={trade.id || trade.transactionHash}>
                  <td className="text-[rgba(0,255,65,0.5)] text-xs">
                    {trade.timestamp ? formatDate(trade.timestamp) : "—"}
                  </td>
                  <td className="max-w-[200px]">
                    <span
                      className="block truncate text-[rgba(0,255,65,0.85)]"
                      title={trade.question || trade.title}
                    >
                      {trade.question || trade.title || trade.marketSlug}
                    </span>
                  </td>
                  <td>
                    <span className="text-[#00b8b8]">{trade.outcome}</span>
                  </td>
                  <td>
                    <span className={isBuy ? "badge-buy" : "badge-sell"}>
                      {trade.side}
                    </span>
                  </td>
                  <td>{Number(trade.size).toFixed(2)}</td>
                  <td>{(Number(trade.price) * 100).toFixed(1)}¢</td>
                  <td>{formatUSD(Number(trade.usdcSize))}</td>
                  <td>
                    {trade.transactionHash ? (
                      <a
                        href={`https://polygonscan.com/tx/${trade.transactionHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#00b8b8] hover:text-[#00ff41] underline transition-colors text-xs"
                      >
                        {shortHash(trade.transactionHash)}
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[rgba(0,255,65,0.5)]">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="neon-btn py-1 px-3 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← PREV
          </button>
          <span>
            Page {page + 1} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="neon-btn py-1 px-3 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            NEXT →
          </button>
        </div>
      )}
    </div>
  );
}
