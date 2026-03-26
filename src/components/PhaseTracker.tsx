"use client";

import { PHASES, type PhaseId, type PhaseStatus } from "@/lib/phases";

interface PhaseTrackerProps {
  currentPhase: PhaseId | "ended";
  mintedPerPhase?: Partial<Record<PhaseId, number>>;
  className?: string;
}

function getPhaseStatus(phaseId: PhaseId, currentPhase: PhaseId | "ended"): PhaseStatus {
  const order: Array<PhaseId | "ended"> = ["team", "gtd", "fcfs", "public", "ended"];
  const phaseIdx = order.indexOf(phaseId);
  const currentIdx = order.indexOf(currentPhase);

  if (phaseIdx < currentIdx) return "closed";
  if (phaseIdx === currentIdx) return "live";
  return "soon";
}

interface PhaseBadgeProps {
  status: PhaseStatus;
}

function PhaseBadge({ status }: PhaseBadgeProps) {
  if (status === "live") {
    return (
      <div className="flex items-center gap-1.5 badge-live rounded px-2 py-0.5">
        <span className="pulse-dot" />
        <span className="font-pixel text-[6px] text-gold">LIVE</span>
      </div>
    );
  }
  if (status === "closed") {
    return (
      <div className="badge-closed rounded px-2 py-0.5">
        <span className="font-pixel text-[6px]">CLOSED</span>
      </div>
    );
  }
  return (
    <div className="badge-soon rounded px-2 py-0.5">
      <span className="font-pixel text-[6px]">SOON</span>
    </div>
  );
}

interface PhaseCardProps {
  phase: (typeof PHASES)[number];
  status: PhaseStatus;
  minted?: number;
  isLast: boolean;
  stepNumber: number;
}

function PhaseCard({ phase, status, minted = 0, isLast, stepNumber }: PhaseCardProps) {
  const isLive = status === "live";
  const isClosed = status === "closed";
  const progressPct = phase.supply > 0 ? Math.min((minted / phase.supply) * 100, 100) : 0;

  return (
    <div className="flex items-stretch gap-0 flex-1 min-w-0">
      {/* Card */}
      <div
        className={`
          relative flex-1 min-w-0 p-4 transition-all duration-300 overflow-hidden
          ${isLive
            ? "bg-bg-card pixel-border"
            : isClosed
            ? "bg-[#0e0e0e] border-2 border-[#222] shadow-none opacity-60"
            : "bg-bg-card border-2 border-[#2a2a2a] shadow-none"
          }
        `}
      >
        {/* Active highlight bar */}
        {isLive && (
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold" />
        )}

        {/* Step number */}
        <div
          className={`
            inline-flex items-center justify-center w-6 h-6 text-[8px] font-pixel mb-3
            ${isLive ? "bg-gold text-black" : isClosed ? "bg-[#222] text-[#555]" : "bg-[#1a1a1a] text-[#666]"}
          `}
        >
          {stepNumber}
        </div>

        {/* Phase name */}
        <div
          className={`font-pixel text-[9px] mb-1 ${isLive ? "text-gold" : isClosed ? "text-[#555]" : "text-[#888]"}`}
        >
          {phase.shortLabel}
        </div>

        {/* Full label on wider screens */}
        <div
          className={`font-sans text-[10px] mb-3 hidden sm:block ${isLive ? "text-white/60" : "text-white/25"}`}
        >
          {phase.description}
        </div>

        {/* Supply */}
        <div className="flex items-baseline gap-1 mb-2">
          <span
            className={`font-pixel text-[11px] ${isLive ? "text-white" : isClosed ? "text-[#444]" : "text-[#555]"}`}
          >
            {phase.supply}
          </span>
          <span className={`font-sans text-[10px] ${isLive ? "text-white/40" : "text-[#333]"}`}>
            NFTs
          </span>
        </div>

        {/* Price badge */}
        <div
          className={`
            inline-block px-2 py-1 font-pixel text-[7px] mb-3
            ${isLive
              ? "bg-gold/10 border border-gold/40 text-gold"
              : isClosed
              ? "bg-[#1a1a1a] border border-[#2a2a2a] text-[#444]"
              : "bg-[#141414] border border-[#222] text-[#555]"
            }
          `}
        >
          {phase.badgeLabel}
        </div>

        {/* Max per wallet */}
        <div
          className={`font-sans text-[10px] mb-3 ${isLive ? "text-white/40" : "text-[#333]"}`}
        >
          {phase.maxPerWallet === "unlimited" ? "No limit / wallet" : "1 per wallet"}
        </div>

        {/* Progress bar (shown when live or closed) */}
        {(isLive || isClosed) && (
          <div className="mt-1">
            <div className="flex justify-between mb-1">
              <span className="font-sans text-[9px] text-white/30">
                {minted} / {phase.supply}
              </span>
              <span className="font-sans text-[9px] text-white/30">
                {progressPct.toFixed(0)}%
              </span>
            </div>
            <div className="h-1.5 bg-[#1a1a1a] w-full overflow-hidden">
              <div
                className="h-full progress-bar-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Status badge */}
        <div className="mt-3">
          <PhaseBadge status={status} />
        </div>
      </div>

      {/* Connector arrow (hidden on last) */}
      {!isLast && (
        <div className="hidden lg:flex items-center px-1 z-10">
          <div
            className={`
              flex items-center justify-center w-6 h-6 font-pixel text-[10px]
              ${isLive || isClosed ? "text-gold" : "text-[#333]"}
            `}
          >
            ▶
          </div>
        </div>
      )}
    </div>
  );
}

export default function PhaseTracker({ currentPhase, mintedPerPhase = {}, className = "" }: PhaseTrackerProps) {
  return (
    <section className={`w-full ${className}`}>
      {/* Section header */}
      <div className="flex items-center gap-4 mb-6">
        <h2 className="font-pixel text-[11px] text-gold">MINT PHASES</h2>
        <div className="flex-1 h-px bg-gradient-to-r from-gold/30 to-transparent" />
        <span className="font-sans text-[11px] text-white/30">888 TOTAL SUPPLY</span>
      </div>

      {/* Phase grid — horizontal on lg, vertical on mobile */}
      <div className="flex flex-col lg:flex-row gap-3 lg:gap-0 lg:items-stretch">
        {PHASES.map((phase, i) => (
          <PhaseCard
            key={phase.id}
            phase={phase}
            status={getPhaseStatus(phase.id, currentPhase)}
            minted={mintedPerPhase[phase.id] ?? 0}
            isLast={i === PHASES.length - 1}
            stepNumber={i + 1}
          />
        ))}
      </div>

      {/* Supply legend */}
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {PHASES.map((phase) => (
          <div key={phase.id} className="flex items-center gap-2">
            <div
              className={`w-2 h-2 ${
                getPhaseStatus(phase.id, currentPhase) === "live"
                  ? "bg-gold"
                  : getPhaseStatus(phase.id, currentPhase) === "closed"
                  ? "bg-[#444]"
                  : "bg-[#333]"
              }`}
            />
            <span className="font-sans text-[10px] text-white/30">
              {phase.shortLabel}: {phase.supply}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
