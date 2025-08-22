require("@nomicfoundation/hardhat-ethers");
require("dotenv").config();

const privateKey = process.env.PRIVATE_KEY;
const hasValidPrivateKey = privateKey && privateKey !== "your_private_key_here" && privateKey.startsWith("0x");

module.exports = {
  solidity: "0.8.20",
  paths: {
    sources: "./src",
    artifacts: "./artifacts",
    cache: "./cache"
  },
  networks: {
    "sei-testnet": {
      type: "http",
      url: process.env.SEI_TESTNET_RPC || "https://evm-rpc-testnet.sei-apis.com",
      ...(hasValidPrivateKey && { accounts: [privateKey] }),
      chainId: 713715
    },
    "sei-mainnet": {
      type: "http",
      url: process.env.SEI_MAINNET_RPC || "https://evm-rpc.sei-apis.com",
      ...(hasValidPrivateKey && { accounts: [privateKey] }),
      chainId: 1329
    }
  }
};
