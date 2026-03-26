export type PhaseId = "team" | "gtd" | "fcfs" | "public";
export type PhaseStatus = "live" | "soon" | "closed" | "ended";

export interface Phase {
  id: PhaseId;
  label: string;
  shortLabel: string;
  supply: number;
  price: string;
  priceWei: bigint;
  maxPerWallet: number | "unlimited";
  merkle: boolean;
  description: string;
  badgeLabel: string;
}

export const PHASES: Phase[] = [
  {
    id: "team",
    label: "TEAM",
    shortLabel: "TEAM",
    supply: 70,
    price: "FREE",
    priceWei: BigInt(0),
    maxPerWallet: "unlimited",
    merkle: true,
    description: "Team & core contributors. Unlimited free mints.",
    badgeLabel: "FREE",
  },
  {
    id: "gtd",
    label: "GUARANTEED",
    shortLabel: "GTD",
    supply: 708,
    price: "0.000139 ETH",
    priceWei: BigInt("139000000000000"),
    maxPerWallet: 1,
    merkle: true,
    description: "Guaranteed allocation for whitelisted holders.",
    badgeLabel: "0.000139 ETH",
  },
  {
    id: "fcfs",
    label: "FCFS",
    shortLabel: "FCFS",
    supply: 80,
    price: "0.000139 ETH",
    priceWei: BigInt("139000000000000"),
    maxPerWallet: 1,
    merkle: true,
    description: "First come, first served for allowlist members.",
    badgeLabel: "0.000139 ETH",
  },
  {
    id: "public",
    label: "PUBLIC",
    shortLabel: "PUBLIC",
    supply: 30,
    price: "0.000139 ETH",
    priceWei: BigInt("139000000000000"),
    maxPerWallet: 1,
    merkle: false,
    description: "Open mint — no allowlist required.",
    badgeLabel: "0.000139 ETH",
  },
];

export const TOTAL_SUPPLY = 888;
export const COLLECTION_NAME = "RETRO ROGUES";
export const COLLECTION_SYMBOL = "RRGZ";
export const CHAIN_NAME = "ETHEREUM";

// Phase index mapping for Thirdweb claimConditions (0-indexed)
export const PHASE_CLAIM_INDEX: Record<PhaseId, number> = {
  team: 0,
  gtd: 1,
  fcfs: 2,
  public: 3,
};
