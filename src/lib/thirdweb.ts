import { createThirdwebClient, getContract } from "thirdweb";
import { ethereum } from "thirdweb/chains";

export const client = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID || "",
});

export const CONTRACT_ADDRESS =
  process.env.NEXT_PUBLIC_CONTRACT_ADDRESS ||
  "0x0000000000000000000000000000000000000000";

export const nftContract = getContract({
  client,
  chain: ethereum,
  address: CONTRACT_ADDRESS,
});

export { ethereum };
