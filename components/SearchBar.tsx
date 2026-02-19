"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = address.trim();
    if (!trimmed) {
      setError("Please enter a wallet address.");
      return;
    }
    if (!/^0x[0-9a-fA-F]{40}$/.test(trimmed)) {
      setError("Invalid Ethereum address format.");
      return;
    }
    setError("");
    router.push(`/${trimmed.toLowerCase()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex gap-0">
        <input
          type="text"
          className="neon-input flex-1 text-sm"
          placeholder="0x... (proxy wallet address)"
          value={address}
          onChange={(e) => {
            setAddress(e.target.value);
            setError("");
          }}
          spellCheck={false}
          autoComplete="off"
        />
        <button type="submit" className="neon-btn shrink-0 px-6">
          TRACK →
        </button>
      </div>
      {error && (
        <p className="mt-2 text-xs text-[#ff4141]">⚠ {error}</p>
      )}
      <p className="mt-3 text-xs text-[rgba(0,255,65,0.4)] leading-relaxed">
        ℹ Use your{" "}
        <span className="text-[#00b8b8]">Polymarket proxy wallet address</span>
        , not your MetaMask EOA.{" "}
        <a
          href="https://docs.polymarket.com/#proxy-wallets"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-[#00ff41] transition-colors"
        >
          What is this?
        </a>
      </p>
    </form>
  );
}
