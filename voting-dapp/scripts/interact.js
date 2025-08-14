const { ethers } = require("hardhat");

async function main() {
  const contractAddress = "0xAb91aFc12993EfD6dB100593991f36C2baAa504E"; // 👈 Thay địa chỉ đã deploy
  const Voting = await ethers.getContractFactory("Voting");
  const voting = Voting.attach(contractAddress);

  // Gọi hàm createProposal
  const tx = await voting.createProposal("Test Title", "Test Description", 600);
  await tx.wait();
  console.log("Proposal created!");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
