"use client";

import Image from "next/image";
import { useState } from "react";

interface NftImageProps {
  tokenId?: number;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const SIZE_MAP = {
  sm: 160,
  md: 280,
  lg: 380,
  xl: 480,
};

export default function NftImage({ tokenId, className = "", size = "lg" }: NftImageProps) {
  const [loaded, setLoaded] = useState(false);
  const px = SIZE_MAP[size];

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Outer glow ring */}
      <div
        className="relative"
        style={{ width: px, maxWidth: "100%" }}
      >
        {/* Corner pixel decorations */}
        <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-gold z-20" />
        <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-gold z-20" />
        <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-gold z-20" />
        <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-gold z-20" />

        {/* Loading skeleton */}
        {!loaded && (
          <div
            className="absolute inset-0 bg-bg-card animate-pulse flex items-center justify-center z-10"
            style={{ aspectRatio: "1/1" }}
          >
            <div className="font-pixel text-[8px] text-gold-dim animate-pulse">
              LOADING...
            </div>
          </div>
        )}

        {/* Main image wrapper with glow */}
        <div
          className={`
            nft-glow overflow-hidden transition-opacity duration-500
            ${loaded ? "opacity-100" : "opacity-0"}
          `}
          style={{ aspectRatio: "1/1" }}
        >
          <Image
            src="/nft-character.jpg"
            alt="RETRO ROGUES — Pixel Art Rogue"
            width={px}
            height={px}
            className="nft-image w-full h-full object-cover"
            onLoad={() => setLoaded(true)}
            priority
            unoptimized
          />
        </div>

        {/* Scanline overlay on image */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
          }}
        />
      </div>

      {/* Token label */}
      <div className="mt-4 px-4 py-2 bg-bg-card pixel-border-sm inline-block">
        <span className="font-pixel text-[9px] text-gold tracking-wide">
          RETRO ROGUES{" "}
          <span className="text-white/50">
            #{tokenId !== undefined ? String(tokenId).padStart(4, "0") : "???"}
          </span>
        </span>
      </div>

      {/* Edition badge */}
      <div className="mt-2 flex items-center gap-2">
        <span className="font-pixel text-[7px] text-gold-dim">888 SUPPLY</span>
        <span className="text-gold-dim">·</span>
        <span className="font-pixel text-[7px] text-gold-dim">ERC-721</span>
        <span className="text-gold-dim">·</span>
        <span className="font-pixel text-[7px] text-gold-dim">ETH</span>
      </div>
    </div>
  );
}
