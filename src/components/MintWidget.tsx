"use client";

import { useState, useCallback } from "react";
import {
  useActiveAccount,
  useReadContract,
  TransactionButton,
  ConnectButton,
} from "thirdweb/react";
import {
  claimTo,
  getActiveClaimCondition,
  getTotalClaimedSupply,
} from "thirdweb/extensions/erc721";
import { toEther } from "thirdweb";
import { client, nftContract, ethereum } from "@/lib/thirdweb";
import { PHASES, TOTAL_SUPPLY, type PhaseId } from "@/lib/phases";

interface MintWidgetProps {
  currentPhase: PhaseId | "ended";
  onMintSuccess?: (txHash: string) => void;
  className?: string;
}

type EligibilityStatus = "checking" | "eligible" | "not_eligible" | "already_minted" | "sold_out" | "unknown";

function EligibilityBadge({ status }: { status: EligibilityStatus }) {
  const configs: Record<EligibilityStatus, { label: string; color: string; icon: string }> = {
    checking: { label: "Checking eligibility...", color: "text-gold-dim", icon: "⟳" },
    eligible: { label: "You are eligible to mint", color: "text-green-400", icon: "✓" },
    not_eligible: { label: "Not on allowlist", color: "text-red-400", icon: "✗" },
    already_minted: { label: "Already minted", color: "text-yellow-500", icon: "!" },
    sold_out: { label: "Phase sold out", color: "text-red-400", icon: "✗" },
    unknown: { label: "Connect wallet to check", color: "text-white/40", icon: "?" },
  };
  const cfg = configs[status];
  return (
    <div className={`flex items-center gap-2 font-sans text-[11px] ${cfg.color}`}>
      <span>{cfg.icon}</span>
      <span>{cfg.label}</span>
    </div>
  );
}

function StatBox({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`p-3 bg-bg-card border ${highlight ? "border-gold/30" : "border-[#2a2a2a]"} text-center`}>
      <div className={`font-pixel text-[13px] mb-1 ${highlight ? "text-gold" : "text-white"}`}>
        {value}
      </div>
      <div className="font-sans text-[10px] text-white/40 uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

export default function MintWidget({ currentPhase, onMintSuccess, className = "" }: MintWidgetProps) {
  const account = useActiveAccount();
  const [mintCount] = useState(1); // fixed at 1 per wallet for all phases
  const [mintSuccess, setMintSuccess] = useState(false);
  const [txHash, setTxHash] = useState<string>("");

  const activePhaseData = PHASES.find((p) => p.id === currentPhase);

  // Read total claimed supply
  const { data: totalMinted, isLoading: mintedLoading } = useReadContract(
    getTotalClaimedSupply,
    { contract: nftContract }
  );

  // Read active claim condition
  const { data: activeCondition, isLoading: conditionLoading } = useReadContract(
    getActiveClaimCondition,
    { contract: nftContract }
  );

  const totalMintedNum = totalMinted ? Number(totalMinted) : 0;
  const remaining = TOTAL_SUPPLY - totalMintedNum;
  const progressPct = (totalMintedNum / TOTAL_SUPPLY) * 100;

  // Determine eligibility
  const getEligibility = useCallback((): EligibilityStatus => {
    if (!account) return "unknown";
    if (currentPhase === "ended") return "sold_out";
    if (remaining <= 0) return "sold_out";
    if (conditionLoading) return "checking";
    // For a real integration, you'd check merkle proofs via claimCondition canClaim
    // This is a simplified UI state — real eligibility is enforced on-chain
    return "eligible";
  }, [account, currentPhase, remaining, conditionLoading]);

  const eligibility = getEligibility();
  const canMint =
    account &&
    eligibility === "eligible" &&
    currentPhase !== "ended" &&
    !mintSuccess;

  const mintPrice =
    activeCondition?.pricePerToken !== undefined
      ? toEther(activeCondition.pricePerToken)
      : activePhaseData?.price === "FREE"
      ? "0"
      : "0.000139";

  const displayPrice =
    mintPrice === "0" || mintPrice === "0.0" ? "FREE" : `${mintPrice} ETH`;

  const handleTransactionSent = () => {
    // Transaction submitted to mempool
  };

  const handleTransactionConfirmed = (receipt: { transactionHash: string }) => {
    setMintSuccess(true);
    setTxHash(receipt.transactionHash);
    onMintSuccess?.(receipt.transactionHash);
  };

  if (currentPhase === "ended") {
    return (
      <div className={`${className} p-6 bg-bg-card border-2 border-[#2a2a2a] text-center`}>
        <div className="font-pixel text-[14px] text-[#555] mb-2">MINT ENDED</div>
        <div className="font-sans text-[12px] text-white/30">All 888 rogues have been claimed.</div>
        <a
          href="https://opensea.io"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 pixel-btn-outline py-3 px-6 text-[9px]"
        >
          VIEW ON OPENSEA
        </a>
      </div>
    );
  }

  return (
    <div className={`${className}`}>
      {/* Widget card */}
      <div className="bg-bg-card pixel-border p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#2a2a2a]">
          <div>
            <div className="font-pixel text-[10px] text-gold mb-1">MINT NOW</div>
            <div className="font-sans text-[11px] text-white/40">
              RETRO ROGUES · RRGZ
            </div>
          </div>
          {activePhaseData && (
            <div className="text-right">
              <div className="font-pixel text-[9px] text-white/50 mb-1">
                PHASE {PHASES.findIndex((p) => p.id === currentPhase) + 1}
              </div>
              <div className="font-pixel text-[11px] text-gold">
                {activePhaseData.shortLabel}
              </div>
            </div>
          )}
        </div>

        {/* Stat row */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          <StatBox
            label="Minted"
            value={mintedLoading ? "..." : totalMintedNum.toString()}
          />
          <StatBox
            label="Supply"
            value={TOTAL_SUPPLY.toString()}
            highlight
          />
          <StatBox
            label="Remain"
            value={mintedLoading ? "..." : remaining.toString()}
          />
        </div>

        {/* Progress bar */}
        <div className="mb-5">
          <div className="flex justify-between mb-1.5">
            <span className="font-sans text-[10px] text-white/30">Minting Progress</span>
            <span className="font-sans text-[10px] text-gold/60">
              {progressPct.toFixed(1)}%
            </span>
          </div>
          <div className="h-2 bg-[#1a1a1a] border border-[#2a2a2a] overflow-hidden">
            <div
              className="h-full progress-bar-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Active phase info */}
        {activePhaseData && (
          <div className="bg-[#111] border border-[#222] p-4 mb-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="pulse-dot" />
              <span className="font-pixel text-[8px] text-gold">
                {activePhaseData.label} PHASE ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="font-sans text-[10px] text-white/30 mb-0.5 uppercase tracking-widest">
                  Price
                </div>
                <div className="font-pixel text-[12px] text-gold">
                  {conditionLoading ? "..." : displayPrice}
                </div>
              </div>
              <div>
                <div className="font-sans text-[10px] text-white/30 mb-0.5 uppercase tracking-widest">
                  Limit
                </div>
                <div className="font-pixel text-[11px] text-white">
                  {activePhaseData.maxPerWallet === "unlimited"
                    ? "∞ / wallet"
                    : "1 / wallet"}
                </div>
              </div>
              <div>
                <div className="font-sans text-[10px] text-white/30 mb-0.5 uppercase tracking-widest">
                  Phase Supply
                </div>
                <div className="font-pixel text-[11px] text-white">
                  {activePhaseData.supply}
                </div>
              </div>
              <div>
                <div className="font-sans text-[10px] text-white/30 mb-0.5 uppercase tracking-widest">
                  Access
                </div>
                <div className="font-pixel text-[10px] text-white">
                  {activePhaseData.merkle ? "ALLOWLIST" : "OPEN"}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success state */}
        {mintSuccess && (
          <div className="mb-5 p-4 bg-green-950/50 border border-green-800/50">
            <div className="font-pixel text-[10px] text-green-400 mb-2">
              MINT SUCCESSFUL!
            </div>
            <div className="font-sans text-[11px] text-green-300/70 mb-3">
              Your RETRO ROGUE is on its way to your wallet.
            </div>
            {txHash && (
              <a
                href={`https://etherscan.io/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[10px] text-gold underline"
              >
                View on Etherscan ↗
              </a>
            )}
          </div>
        )}

        {/* Connect / Mint section */}
        {!account ? (
          <div className="flex flex-col items-center gap-4">
            <div className="font-sans text-[11px] text-white/40 text-center">
              Connect your wallet to mint
            </div>
            <ConnectButton
              client={client}
              chain={ethereum}
              connectButton={{
                label: "CONNECT WALLET",
                className: "pixel-btn py-3 px-6 text-[9px] w-full",
                style: {
                  background: "#FFD700",
                  color: "#000",
                  border: "2px solid #000",
                  boxShadow: "4px 4px 0px #000",
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "9px",
                  width: "100%",
                },
              }}
              detailsButton={{
                style: {
                  background: "#161616",
                  color: "#FFD700",
                  border: "2px solid #FFD700",
                  boxShadow: "2px 2px 0px #FFD700",
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "8px",
                },
              }}
            />
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {/* Eligibility status */}
            <EligibilityBadge status={eligibility} />

            {/* Mint quantity display (fixed at 1) */}
            <div className="flex items-center justify-between p-3 bg-[#111] border border-[#2a2a2a]">
              <span className="font-sans text-[11px] text-white/50">Quantity</span>
              <div className="flex items-center gap-3">
                <span className="font-pixel text-[14px] text-white">{mintCount}</span>
              </div>
            </div>

            {/* Price summary */}
            <div className="flex items-center justify-between p-3 bg-[#111] border border-[#2a2a2a]">
              <span className="font-sans text-[11px] text-white/50">Total</span>
              <span className="font-pixel text-[13px] text-gold">{displayPrice}</span>
            </div>

            {/* Transaction Button */}
            {canMint && activePhaseData ? (
              <TransactionButton
                transaction={() =>
                  claimTo({
                    contract: nftContract,
                    to: account.address,
                    quantity: BigInt(mintCount),
                  })
                }
                onTransactionSent={handleTransactionSent}
                onTransactionConfirmed={handleTransactionConfirmed}
                onError={(err) => {
                  console.error("Mint error:", err);
                }}
                className="pixel-btn py-4 px-8 text-[10px] w-full text-center"
                style={{
                  background: "#FFD700",
                  color: "#000",
                  border: "2px solid #000",
                  boxShadow: "4px 4px 0px #000",
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: "10px",
                  width: "100%",
                  padding: "16px 32px",
                  cursor: "pointer",
                  transition: "all 0.1s",
                }}
              >
                MINT {mintCount} ROGUE
              </TransactionButton>
            ) : (
              <button
                disabled
                className="pixel-btn py-4 px-8 text-[10px] w-full text-center opacity-50 cursor-not-allowed"
              >
                {mintSuccess
                  ? "MINTED!"
                  : eligibility === "already_minted"
                  ? "ALREADY MINTED"
                  : eligibility === "not_eligible"
                  ? "NOT ELIGIBLE"
                  : eligibility === "sold_out"
                  ? "SOLD OUT"
                  : "MINT UNAVAILABLE"}
              </button>
            )}

            {/* Disconnect / wallet switcher */}
            <div className="flex justify-center">
              <ConnectButton
                client={client}
                chain={ethereum}
                detailsButton={{
                  style: {
                    background: "transparent",
                    color: "#555",
                    border: "1px solid #2a2a2a",
                    fontFamily: "'Press Start 2P', monospace",
                    fontSize: "7px",
                    padding: "6px 12px",
                  },
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="mt-3 font-sans text-[9px] text-white/20 text-center leading-relaxed px-2">
        Minting is final and non-refundable. Gas fees apply. Smart contract
        enforces eligibility and phase limits on-chain.
      </div>
    </div>
  );
}
