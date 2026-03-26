"use client";

import { useState } from "react";
import { type PhaseId } from "@/lib/phases";
import HeroSection from "@/components/HeroSection";
import PhaseTracker from "@/components/PhaseTracker";
import MintWidget from "@/components/MintWidget";
import StatsBar from "@/components/StatsBar";
import Footer from "@/components/Footer";

// In production, this would be read from the contract's active claim condition index.
// For the UI demo, we default to 'gtd' (phase 2).
const DEFAULT_CURRENT_PHASE: PhaseId = "gtd";

export default function MintPage() {
  const [currentPhase] = useState<PhaseId | "ended">(DEFAULT_CURRENT_PHASE);
  const [mintedPerPhase] = useState<Partial<Record<PhaseId, number>>>({
    team: 70, // team phase completed
    gtd: 312, // in progress
    fcfs: 0,
    public: 0,
  });

  return (
    <main className="relative min-h-screen bg-bg-primary overflow-x-hidden">
      {/* Scanline overlay */}
      <div className="scanlines" />

      {/* Pixel grid background */}
      <div className="fixed inset-0 pixel-grid-bg pointer-events-none" />

      {/* Nav bar */}
      <nav className="relative z-10 border-b border-[#2a2a2a] bg-bg-secondary/80 backdrop-blur-sm sticky top-0">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-pixel text-[10px] sm:text-[12px] text-gold">
            RETRO ROGUES
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block font-sans text-[11px] text-white/30">
              888 · RRGZ · ETH
            </span>
            <a
              href="https://x.com/retroroguesnft?s=21"
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-[8px] text-white/30 hover:text-gold transition-colors"
              aria-label="Twitter"
            >
              X
            </a>
            <a
              href="https://opensea.io"
              target="_blank"
              rel="noopener noreferrer"
              className="font-pixel text-[8px] text-white/30 hover:text-gold transition-colors"
              aria-label="OpenSea"
            >
              OS
            </a>
          </div>
        </div>
      </nav>

      {/* Stats bar / ticker */}
      <StatsBar currentPhase={currentPhase} className="relative z-10" />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8">
        {/* Hero */}
        <HeroSection className="mb-12" />

        {/* Phase tracker */}
        <PhaseTracker
          currentPhase={currentPhase}
          mintedPerPhase={mintedPerPhase}
          className="mb-12"
        />

        {/* Mint widget — centered, max-width */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-pixel text-[11px] text-gold">MINT</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gold/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left: Context cards */}
            <div className="flex flex-col gap-4">
              {/* What is RETRO ROGUES */}
              <div className="bg-bg-card pixel-border-dark p-5">
                <h3 className="font-pixel text-[9px] text-gold mb-3">
                  WHO ARE THE ROGUES?
                </h3>
                <p className="font-sans text-[12px] text-white/50 leading-relaxed">
                  888 pixel art characters — each a rogue, a legend, a story.
                  Old school vibes, new-era ownership. Hand-crafted on Ethereum,
                  built to last forever.
                </p>
              </div>

              {/* Phase benefits */}
              <div className="bg-bg-card pixel-border-dark p-5">
                <h3 className="font-pixel text-[9px] text-gold mb-3">
                  CURRENT PHASE PERKS
                </h3>
                <ul className="flex flex-col gap-2">
                  {[
                    "1 mint per wallet",
                    "Guaranteed allocation",
                    "0.000139 ETH flat price",
                    "Allowlist verified on-chain",
                  ].map((perk) => (
                    <li key={perk} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-gold flex-shrink-0" />
                      <span className="font-sans text-[11px] text-white/50">
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Warning */}
              <div className="bg-[#161010] border border-yellow-900/30 p-4">
                <div className="flex items-start gap-2">
                  <span className="font-pixel text-[8px] text-yellow-600 flex-shrink-0">
                    !
                  </span>
                  <p className="font-sans text-[10px] text-yellow-700/70 leading-relaxed">
                    Beware of scams. The only official mint site is this page.
                    Never share your seed phrase.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Mint widget */}
            <MintWidget
              currentPhase={currentPhase}
              onMintSuccess={(hash) => {
                console.log("Minted! tx:", hash);
              }}
            />
          </div>
        </section>

        {/* FAQ section */}
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-pixel text-[11px] text-gold">FAQ</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gold/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                q: "What is the total supply?",
                a: "888 unique RETRO ROGUES. No more, no less. Each is a 1-of-1 pixel art character.",
              },
              {
                q: "How many phases are there?",
                a: "4 phases: TEAM (70, free), GTD (708, 0.000139 ETH), FCFS (80, 0.000139 ETH), PUBLIC (30, 0.000139 ETH).",
              },
              {
                q: "How do I get on the allowlist?",
                a: "Follow our Twitter for allowlist announcements. GTD and FCFS lists are verified on-chain via Merkle proof.",
              },
              {
                q: "What wallet do I need?",
                a: "Any Ethereum-compatible wallet — MetaMask, Coinbase Wallet, Rainbow, WalletConnect, and more.",
              },
              {
                q: "Is there a limit per wallet?",
                a: "1 per wallet for GTD, FCFS, and PUBLIC phases. TEAM phase has no limit.",
              },
              {
                q: "Where can I see my NFT after minting?",
                a: "Your RETRO ROGUE will appear in your wallet and on OpenSea immediately after mint confirmation.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="bg-bg-card border border-[#2a2a2a] p-4 hover:border-gold/20 transition-colors"
              >
                <h4 className="font-pixel text-[8px] text-gold mb-2">
                  {item.q}
                </h4>
                <p className="font-sans text-[11px] text-white/45 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA banner */}
        <section className="mb-12">
          <div className="relative overflow-hidden bg-bg-card pixel-border p-8 text-center">
            {/* Background glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,215,0,0.04) 0%, transparent 70%)",
              }}
            />

            <div className="relative">
              <div className="font-pixel text-[10px] sm:text-[12px] text-gold mb-3">
                888 ROGUES. ONE SHOT.
              </div>
              <p className="font-sans text-[13px] text-white/40 mb-6 max-w-lg mx-auto">
                Once they&apos;re gone, they&apos;re gone. Get your RETRO ROGUE
                before the public phase opens.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#mint"
                  className="pixel-btn py-3 px-8 text-[9px] inline-block"
                >
                  MINT NOW
                </a>
                <a
                  href="https://x.com/retroroguesnft?s=21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn-outline py-3 px-8 text-[9px] inline-block"
                >
                  FOLLOW US
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
