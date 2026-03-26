"use client";

import NftImage from "./NftImage";

interface HeroSectionProps {
  className?: string;
}

export default function HeroSection({ className = "" }: HeroSectionProps) {
  return (
    <section className={`relative flex flex-col items-center text-center pt-12 pb-8 ${className}`}>
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(255,215,0,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Badge row */}
      <div className="relative flex flex-wrap items-center justify-center gap-2 mb-6">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gold/10 border border-gold/30">
          <span className="pulse-dot" />
          <span className="font-pixel text-[8px] text-gold">MINTING LIVE</span>
        </div>
        <div className="px-3 py-1.5 bg-[#161616] border border-[#2a2a2a]">
          <span className="font-sans text-[10px] text-white/40">
            ERC-721 · ETHEREUM
          </span>
        </div>
        <div className="px-3 py-1.5 bg-[#161616] border border-[#2a2a2a]">
          <span className="font-sans text-[10px] text-white/40">
            THIRDWEB DROP
          </span>
        </div>
      </div>

      {/* Main title */}
      <h1 className="relative font-pixel text-3xl sm:text-4xl md:text-5xl text-gold-gradient mb-2 leading-tight tracking-tight">
        RETRO
        <br />
        ROGUES
      </h1>

      {/* Subtitle / tagline */}
      <p className="font-sans text-[13px] sm:text-[14px] text-white/40 mb-6 max-w-md leading-relaxed">
        888 pixel art rogues. Hand-crafted on Ethereum.
        <br className="hidden sm:block" />
        Old school cool. Permanent legacy.
      </p>

      {/* Info badge strip */}
      <div className="flex flex-wrap items-center justify-center gap-0 mb-8">
        {[
          { label: "888", sub: "SUPPLY" },
          { label: "RRGZ", sub: "SYMBOL" },
          { label: "ETH", sub: "CHAIN" },
          { label: "FREE", sub: "TEAM PHASE" },
        ].map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center px-4 py-2 border-r border-[#2a2a2a] last:border-r-0"
          >
            <span className="font-pixel text-[11px] text-white">{item.label}</span>
            <span className="font-sans text-[9px] text-white/30 mt-0.5">{item.sub}</span>
          </div>
        ))}
      </div>

      {/* NFT Character Image — center stage */}
      <div className="relative mb-8 float-anim">
        <NftImage size="xl" />
      </div>

      {/* Pixel art description row */}
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
        {[
          "WHITE BEARD",
          "GOLD SHADES",
          "SIGNATURE CIGAR",
          "PIXEL ART",
        ].map((trait) => (
          <div key={trait} className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-gold" />
            <span className="font-sans text-[10px] text-white/30">{trait}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
