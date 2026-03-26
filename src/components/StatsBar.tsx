"use client";

import { useReadContract } from "thirdweb/react";
import { getTotalClaimedSupply } from "thirdweb/extensions/erc721";
import { nftContract } from "@/lib/thirdweb";
import { TOTAL_SUPPLY, PHASES, type PhaseId } from "@/lib/phases";

interface StatsBarProps {
  currentPhase: PhaseId | "ended";
  className?: string;
}

function StatItem({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center gap-1 px-6 py-3 border-r border-[#2a2a2a] last:border-r-0">
      <div className="font-pixel text-[14px] sm:text-[16px] text-gold">{value}</div>
      {sub && <div className="font-sans text-[9px] text-white/30">{sub}</div>}
      <div className="font-sans text-[10px] text-white/40 uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

export default function StatsBar({ currentPhase, className = "" }: StatsBarProps) {
  const { data: totalMinted, isLoading } = useReadContract(
    getTotalClaimedSupply,
    { contract: nftContract }
  );

  const totalMintedNum = totalMinted ? Number(totalMinted) : 0;
  const remaining = TOTAL_SUPPLY - totalMintedNum;
  const progressPct = ((totalMintedNum / TOTAL_SUPPLY) * 100).toFixed(1);

  const phaseIndex = PHASES.findIndex((p) => p.id === currentPhase);
  const phasesRemaining =
    currentPhase === "ended" ? 0 : PHASES.length - phaseIndex;

  const activePhase = PHASES.find((p) => p.id === currentPhase);

  return (
    <div className={`${className}`}>
      {/* Ticker tape */}
      <div className="overflow-hidden bg-gold py-1 mb-0">
        <div className="ticker-inner">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="font-pixel text-[8px] text-black">
              {[
                "RETRO ROGUES",
                "·",
                "888 SUPPLY",
                "·",
                "RRGZ",
                "·",
                "ETHEREUM MAINNET",
                "·",
                "ERC-721",
                "·",
                "PIXEL ART",
                "·",
                "STAY ROGUE",
                "·",
                "RETRO ROGUES",
                "·",
                "888 SUPPLY",
                "·",
                "RRGZ",
                "·",
                "ETHEREUM MAINNET",
                "·",
                "ERC-721",
                "·",
                "PIXEL ART",
                "·",
                "STAY ROGUE",
                "·",
              ]
                .map((t) => `\u00A0\u00A0${t}`)
                .join("")}
            </span>
          ))}
        </div>
      </div>

      {/* Stats row */}
      <div className="bg-bg-card border-y border-[#2a2a2a]">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center sm:justify-between">
          <StatItem
            label="Total Minted"
            value={isLoading ? "..." : totalMintedNum.toLocaleString()}
            sub={`of ${TOTAL_SUPPLY.toLocaleString()}`}
          />
          <StatItem
            label="Remaining"
            value={isLoading ? "..." : remaining.toLocaleString()}
          />
          <StatItem
            label="Progress"
            value={isLoading ? "..." : `${progressPct}%`}
          />
          <StatItem
            label="Active Phase"
            value={activePhase ? activePhase.shortLabel : "ENDED"}
          />
          <StatItem
            label="Phases Left"
            value={phasesRemaining.toString()}
            sub={`of ${PHASES.length} total`}
          />
        </div>

        {/* Global progress bar */}
        <div className="max-w-5xl mx-auto px-4 pb-3">
          <div className="h-1.5 bg-[#1a1a1a] w-full overflow-hidden">
            <div
              className="h-full progress-bar-fill transition-all duration-1000"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
