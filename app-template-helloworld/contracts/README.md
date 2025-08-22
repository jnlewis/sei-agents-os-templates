# Smart Contracts

## Structure
- Place `.sol` files in `/src` folder
- Configure deployment in `.env` file
- Built artifacts output to `/artifacts`

## Setup
```bash
# Set private key in .env (Only for deployment)
PRIVATE_KEY=0x1234567890abcdef...

# Install dependencies (if needed)
npm install
```

## Commands
```bash
# Compile contracts
npm run build

# Deploy to SEI testnet (Create /scripts/deploy.js first and add the command in package.json)
npm run deploy:testnet

# Deploy to SEI mainnet (Create /scripts/deploy.js first and add the command in package.json)
npm run deploy:mainnet
```

## Networks
- **SEI Testnet**: Chain ID 713715, RPC: https://evm-rpc-testnet.sei-apis.com
- **SEI Mainnet**: Chain ID 1329, RPC: https://evm-rpc.sei-apis.com

## Examples

File: /src/SimpleToken.sol
```
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SimpleToken is ERC20, Ownable {
    constructor(
        string memory name,
        string memory symbol,
        uint256 initialSupply
    ) ERC20(name, symbol) Ownable(msg.sender) {
        _mint(msg.sender, initialSupply * 10**decimals());
    }

    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
}
```

File: /scripts/deploy.js
```
const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  
  console.log("Deploying contracts with account:", deployer.address);
 
  const SimpleToken = await ethers.getContractFactory("SimpleToken");
  const token = await SimpleToken.deploy(
    "Sample Token",    // name
    "SAMPLE",         // symbol
    1000000          // initial supply (1M tokens)
  );

  await token.waitForDeployment();
  
  console.log("SimpleToken deployed to:", await token.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```
