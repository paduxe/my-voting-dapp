const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voting contract", function () {
  it("should create a proposal", async function () {
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy();

    await voting.waitForDeployment();

    const proposalTitle = "My Proposal";
    const description = "My Description";
    const duration = 3600; // seconds

    await voting.createProposal(proposalTitle, description, duration);

    // Nếu contract bắt đầu từ id = 1
    const result = await voting.proposals(1);

    expect(result.title).to.equal(proposalTitle);
    expect(result.description).to.equal(description);
  });
});
