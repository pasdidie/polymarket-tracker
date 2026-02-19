// TypeScript types for Polymarket API responses

export interface Position {
  conditionId: string;
  marketSlug: string;
  title: string;
  question: string;
  outcome: string;
  outcomeIndex: number;
  size: number;
  avgPrice: number;
  currentPrice: number;
  unrealizedPnl: number;
  unrealizedPnlPercent: number;
  cashPnl: number;
  percentPnl: number;
  initialValue: number;
  currentValue: number;
  endDate?: string;
  closed: boolean;
}

export interface Trade {
  id: string;
  transactionHash: string;
  timestamp: number;
  marketSlug: string;
  title: string;
  question: string;
  outcome: string;
  outcomeIndex: number;
  side: "BUY" | "SELL";
  size: number;
  price: number;
  usdcSize: number;
  feeRateBps?: number;
  type?: string;
}

export interface PortfolioValue {
  value: number;
  totalBought: number;
  totalSold: number;
  realizedPnl: number;
  unrealizedPnl: number;
}

export interface WalletStats {
  totalValue: number;
  realizedPnl: number;
  unrealizedPnl: number;
  totalPnl: number;
  totalPnlPercent: number;
  winRate: number;
  openPositions: number;
}

// Compute stats from positions + value data
export function computeStats(
  positions: Position[],
  valueData: PortfolioValue | null
): WalletStats {
  const openPositions = positions.filter((p) => !p.closed && p.size > 0);

  const totalValue = valueData?.value ?? 0;
  const realizedPnl = valueData?.realizedPnl ?? 0;
  const unrealizedPnl = valueData?.unrealizedPnl ?? openPositions.reduce((s, p) => s + p.unrealizedPnl, 0);
  const totalPnl = realizedPnl + unrealizedPnl;

  const totalBought = valueData?.totalBought ?? 0;
  const totalPnlPercent = totalBought > 0 ? (totalPnl / totalBought) * 100 : 0;

  // Win rate: positions with positive PnL / total closed + open
  const winners = openPositions.filter((p) => p.unrealizedPnl > 0).length;
  const winRate = openPositions.length > 0 ? (winners / openPositions.length) * 100 : 0;

  return {
    totalValue,
    realizedPnl,
    unrealizedPnl,
    totalPnl,
    totalPnlPercent,
    winRate,
    openPositions: openPositions.length,
  };
}

// Format USD
export function formatUSD(value: number): string {
  if (Math.abs(value) >= 1000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

// Format percentage
export function formatPct(value: number): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;
}

// Format date
export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Shorten address
export function shortAddr(addr: string): string {
  if (addr.length < 10) return addr;
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

// Shorten tx hash
export function shortHash(hash: string): string {
  if (!hash || hash.length < 10) return hash;
  return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
}
