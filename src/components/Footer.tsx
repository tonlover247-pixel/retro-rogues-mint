"use client";

import { CONTRACT_ADDRESS } from "@/lib/thirdweb";
import { COLLECTION_NAME, COLLECTION_SYMBOL, TOTAL_SUPPLY } from "@/lib/phases";
import { useState } from "react";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const shortAddress = CONTRACT_ADDRESS
    ? `${CONTRACT_ADDRESS.slice(0, 6)}...${CONTRACT_ADDRESS.slice(-4)}`
    : "0x0000...0000";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <footer className="border-t border-[#2a2a2a] bg-bg-secondary mt-16">
      {/* Top bar */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="font-pixel text-[13px] text-gold mb-3">
              {COLLECTION_NAME}
            </div>
            <div className="font-sans text-[11px] text-white/40 leading-relaxed">
              {TOTAL_SUPPLY} unique pixel art rogues on Ethereum.
              Hand-crafted. Fully on-chain. Built different.
            </div>
            <div className="mt-3 font-pixel text-[9px] text-gold/50">
              {COLLECTION_SYMBOL} · ERC-721
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <div className="font-pixel text-[9px] text-white/50 mb-1 uppercase">
              Links
            </div>
            <a
              href={`https://opensea.io/collection/retro-rogues`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-sans text-[12px] text-white/40 hover:text-gold transition-colors"
            >
              <span>↗</span>
              <span>OpenSea</span>
            </a>
            <a
              href="https://x.com/retroroguesnft?s=21"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-sans text-[12px] text-white/40 hover:text-gold transition-colors"
            >
              <span>↗</span>
              <span>Twitter / X</span>
            </a>
            <a
              href={`https://etherscan.io/address/${CONTRACT_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-sans text-[12px] text-white/40 hover:text-gold transition-colors"
            >
              <span>↗</span>
              <span>Etherscan</span>
            </a>
          </div>

          {/* Contract */}
          <div>
            <div className="font-pixel text-[9px] text-white/50 mb-3 uppercase">
              Contract
            </div>
            <div className="flex items-center gap-2 p-2 bg-bg-card border border-[#2a2a2a] mb-2">
              <span className="font-sans text-[10px] text-white/50 flex-1 truncate font-mono">
                {shortAddress}
              </span>
              <button
                onClick={handleCopyAddress}
                className="font-pixel text-[7px] text-gold hover:text-gold-dim transition-colors flex-shrink-0"
              >
                {copied ? "COPIED!" : "COPY"}
              </button>
            </div>
            <div className="font-sans text-[9px] text-white/20">
              Ethereum Mainnet · Thirdweb ERC-721 Drop
            </div>
            <a
              href={`https://etherscan.io/address/${CONTRACT_ADDRESS}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 font-sans text-[9px] text-gold/50 hover:text-gold transition-colors"
            >
              Verify on Etherscan ↗
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1a1a1a]">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="font-pixel text-[7px] text-white/20">
            © 2025 RETRO ROGUES. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-4">
            <span className="font-sans text-[9px] text-white/20">
              Built with Thirdweb v5
            </span>
            <span className="font-sans text-[9px] text-white/20">·</span>
            <span className="font-sans text-[9px] text-white/20">
              STAY ROGUE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
