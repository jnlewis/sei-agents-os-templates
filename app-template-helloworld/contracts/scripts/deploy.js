const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  
  console.log("Deploying contracts with account:", deployer.address);
 
  const HelloWorld = await ethers.getContractFactory("HelloWorld");
  const helloWorld = await HelloWorld.deploy("Hello, Sei Network!");

  await helloWorld.waitForDeployment();
  
  const contractAddress = await helloWorld.getAddress();
  console.log("HelloWorld deployed to:", contractAddress);
  
  // You can save this address to a file if needed for the frontend
  console.log("Contract deployment complete!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });