const { ethers } = require("hardhat");

async function main() {
  const Voting = await ethers.getContractFactory("Voting");
  const voting = await Voting.deploy();         // 🛠️ GỌI deploy()

  console.log("Voting deployed to:", voting.target); // ✅ In địa chỉ contract
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
