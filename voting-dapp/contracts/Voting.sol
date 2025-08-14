// contracts/HelloWorld.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {
    struct Proposal {
        uint id;
        string title;
        string description;
        uint agreeVotes;
        uint disagreeVotes;
        uint deadline;
        bool closed;
        address creator;

    }

    uint public proposalCount;
    mapping(uint => Proposal) public proposals;
    mapping(uint => mapping(address => bool)) public proposalVotes;
    address public owner;

    event ProposalCreated(uint id, string title, uint deadline);
    event Voted(uint proposalId, address owner, bool support);
    event ProposalClosed(uint proposalId);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    modifier proposalExists(uint id) {
        require(id > 0 && id <= proposalCount, "Proposal not found");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function createProposal(string memory title, string memory description, uint durationInSeconds) external {
        proposalCount++;
        Proposal storage p = proposals[proposalCount];
        p.id = proposalCount;
        p.title = title;
        p.description = description;
        p.creator = msg.sender;
        p.deadline = block.timestamp + durationInSeconds;

        emit ProposalCreated(proposalCount, title, p.deadline);
    }

    function vote(uint proposalId, bool support) external proposalExists(proposalId) {
        Proposal storage p = proposals[proposalId];
        require(!p.closed, "Voting closes");
        require(block.timestamp < p.deadline, "Deadline passed");
        require(!proposalVotes[proposalId][msg.sender], "Already voted");


        proposalVotes[proposalId][msg.sender] = true;
        if (support) {
            p.agreeVotes++;
        } else {
            p.disagreeVotes++;
        }
        emit Voted(proposalId, msg.sender, support);
    }
    
    function closeProposal(uint proposalId) external proposalExists(proposalId) onlyOwner {
       Proposal storage p = proposals[proposalId];
       require(!p.closed, "Already Closed");
       require(block.timestamp >= p.deadline, "Voting not ended");

       p.closed = true;
        emit ProposalClosed(proposalId);
    }

    function getProposal(uint id) external view proposalExists(id) returns (uint, string memory, string memory, uint, uint, uint, bool, address) {
        Proposal storage p = proposals[id];
        return (
            p.id, p.title, p.description, p.agreeVotes, p.disagreeVotes, p.deadline, p.closed, p.creator
        );
    }

    function hasVotedFunc(uint proposalId, address voter) external view proposalExists(proposalId) returns (bool) {
    return proposalVotes[proposalId][voter];
}

}