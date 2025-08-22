const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  const privateKey = process.env.PRIVATE_KEY;
  
  if (!privateKey || privateKey === "your_private_key_here") {
    console.error("❌ Error: Please update your PRIVATE_KEY in the .env file before deploying.");
    console.error("   Set PRIVATE_KEY=0x... with your actual private key");
    process.exit(1);
  }

  const [deployer] = await ethers.getSigners();
  
  console.log("Deploying contracts with the account:", deployer.address);
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString());

  const SampleToken = await ethers.getContractFactory("SampleToken");
  const token = await SampleToken.deploy();
  
  await token.waitForDeployment();
  
  console.log("SampleToken deployed to:", await token.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
