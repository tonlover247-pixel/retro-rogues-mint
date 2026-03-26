# RETRO ROGUES — Mint Site

888 pixel art rogues on Ethereum. Built with Next.js 14 + Thirdweb v5.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your_client_id_from_thirdweb_dashboard
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourDeployedContractAddress
```

Get your Thirdweb Client ID at: https://thirdweb.com/dashboard/settings

### 3. Run development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production
```bash
npm run build
npm start
```

## Contract Setup (Thirdweb Dashboard)

1. Deploy an **ERC-721 NFT Drop** on Ethereum Mainnet via thirdweb.com/dashboard
2. Set up 4 Claim Conditions (phases):
   - Phase 1 TEAM: 70 supply, 0 ETH, unlimited/wallet, Merkle allowlist
   - Phase 2 GTD: 708 supply, 0.000139 ETH, 1/wallet, Merkle allowlist
   - Phase 3 FCFS: 80 supply, 0.000139 ETH, 1/wallet, Merkle allowlist
   - Phase 4 PUBLIC: 30 supply, 0.000139 ETH, 1/wallet, no allowlist
3. Copy contract address to `.env.local`

## Tech Stack

- **Next.js 14** — App Router
- **Thirdweb v5** — wallet connect + minting
- **Tailwind CSS** — styling
- **Press Start 2P** — pixel font
- **TypeScript** — type safety

## Deployment

Deploy to Vercel:
```bash
npm i -g vercel
vercel --prod
```

Add env vars in Vercel dashboard under Project Settings > Environment Variables.
