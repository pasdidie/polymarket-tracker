"use client";

import { useState, useMemo } from "react";
import { Position, formatUSD, formatPct } from "@/lib/polymarket";

interface Props {
  positions: Position[];
}

type SortKey = "title" | "outcome" | "size" | "avgPrice" | "currentPrice" | "unrealizedPnl" | "unrealizedPnlPercent";
type SortDir = "asc" | "desc";

export default function PositionsTable({ positions }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("unrealizedPnl");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const open = positions.filter((p) => !p.closed && p.size > 0);

  const sorted = useMemo(() => {
    return [...open].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "string" && typeof bv === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      const an = Number(av);
      const bn = Number(bv);
      return sortDir === "asc" ? an - bn : bn - an;
    });
  }, [open, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function arrow(key: SortKey) {
    if (sortKey !== key) return " ↕";
    return sortDir === "asc" ? " ↑" : " ↓";
  }

  if (open.length === 0) {
    return (
      <div className="neon-card p-6 text-center text-[rgba(0,255,65,0.4)] text-sm">
        No open positions found.
      </div>
    );
  }

  return (
    <div className="neon-card overflow-x-auto">
      <table className="neon-table">
        <thead>
          <tr>
            <th onClick={() => toggleSort("title")}>Market{arrow("title")}</th>
            <th onClick={() => toggleSort("outcome")}>Outcome{arrow("outcome")}</th>
            <th onClick={() => toggleSort("size")}>Size{arrow("size")}</th>
            <th onClick={() => toggleSort("avgPrice")}>Avg Price{arrow("avgPrice")}</th>
            <th onClick={() => toggleSort("currentPrice")}>Current{arrow("currentPrice")}</th>
            <th onClick={() => toggleSort("unrealizedPnl")}>Unreal. PnL{arrow("unrealizedPnl")}</th>
            <th onClick={() => toggleSort("unrealizedPnlPercent")}>PnL %{arrow("unrealizedPnlPercent")}</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((pos) => {
            const pnlPos = pos.unrealizedPnl >= 0;
            return (
              <tr key={`${pos.conditionId}-${pos.outcome}`}>
                <td className="max-w-[220px]">
                  <span
                    className="block truncate text-[rgba(0,255,65,0.9)]"
                    title={pos.question || pos.title}
                  >
                    {pos.question || pos.title || pos.marketSlug}
                  </span>
                </td>
                <td>
                  <span className="text-[#00b8b8]">{pos.outcome}</span>
                </td>
                <td>{pos.size.toFixed(2)}</td>
                <td>{(pos.avgPrice * 100).toFixed(1)}¢</td>
                <td>{(pos.currentPrice * 100).toFixed(1)}¢</td>
                <td className={pnlPos ? "text-neon" : "text-sell"}>
                  {formatUSD(pos.unrealizedPnl)}
                </td>
                <td>
                  <span
                    className={`px-2 py-0.5 text-xs ${
                      pnlPos
                        ? "text-[#00ff41] bg-[rgba(0,255,65,0.1)] border border-[rgba(0,255,65,0.25)]"
                        : "text-[#ff4141] bg-[rgba(255,65,65,0.1)] border border-[rgba(255,65,65,0.25)]"
                    }`}
                  >
                    {formatPct(pos.unrealizedPnlPercent ?? pos.percentPnl ?? 0)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
