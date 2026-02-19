import { NextRequest, NextResponse } from "next/server";

const BASE = "https://data-api.polymarket.com";

export async function GET(req: NextRequest) {
  const address = req.nextUrl.searchParams.get("address");
  const limit = req.nextUrl.searchParams.get("limit") ?? "500";
  const offset = req.nextUrl.searchParams.get("offset") ?? "0";

  if (!address) {
    return NextResponse.json({ error: "Missing address" }, { status: 400 });
  }

  try {
    const url = `${BASE}/trades?user=${address}&limit=${limit}&offset=${offset}`;
    const res = await fetch(url, {
      headers: { "Accept": "application/json" },
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json(
        { error: `Upstream error ${res.status}`, detail: text },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("[trades]", err);
    return NextResponse.json({ error: "Failed to fetch trades" }, { status: 500 });
  }
}
