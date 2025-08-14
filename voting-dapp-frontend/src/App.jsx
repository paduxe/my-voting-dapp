import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { VotingABI, VotingAddress } from './contracts/Voting.js';

function App() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [proposalTitle, setProposalTitle] = useState("");
  const [proposalDescription, setProposalDescription] = useState("");
  const [proposals, setProposals] = useState([]);

  const connectWallet = async () => {
    if (window.ethereum) {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      setAccount(address);

      const votingContract = new ethers.Contract(VotingAddress, VotingABI, signer);
      setContract(votingContract);
    } else {
      alert("Please install MetaMask");
    }
  };

  const createProposal = async () => {
    try {
      const tx = await contract.createProposal(proposalTitle, proposalDescription, 86400);
      await tx.wait();
      alert("Proposal created!");
      loadProposals();
    } catch (err) {
      alert("Create failed: " + err.message);
    }
  };

const vote = async (proposal, support) => {
  try {
    const now = Math.floor(Date.now() / 1000);
    if (Number(proposal.deadline) < now) {
      alert("Proposal has expired");
      return;
    }

    const tx = await contract.vote(proposal.id, support);
    await tx.wait();
    alert("Voted!");
    loadProposals();
  } catch (err) {
    alert("Vote failed: " + err.message);
  }
};


  const loadProposals = async () => {
    const count = await contract.proposalCount();
    const items = [];
    for (let i = 1; i <= count; i++) {
      const p = await contract.proposals(i);
      items.push({
        id: i,
        title: p.title,
        agree: p.agreeVotes,
        disagree: p.disagreeVotes,
        deadline: p.deadline
      });
    }
    setProposals(items);

  };

  useEffect(() => {
    if (contract) {
      loadProposals();
    }
  }, [contract]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Voting DApp</h1>
      {!account && <button onClick={connectWallet}>Connect Wallet</button>}
      {account && (
        <>
          <p>Connected: {account}</p>

          <h2>Create Proposal</h2>
          <input
            type="text"
            placeholder="Title"
            value={proposalTitle}
            onChange={(e) => setProposalTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Description"
            value={proposalDescription}
            onChange={(e) => setProposalDescription(e.target.value)}
          />
          <button onClick={createProposal}>Create</button>

          <h2>All Proposals</h2>
          <ul>
            {proposals.map((p) => (
              <li key={p.id}>
                <strong>{p.title}</strong> | Agree: {p.agree.toString()} | Disagree: {p.disagree.toString()} <br />
                Deadline: {new Date(Number(p.deadline) * 1000).toLocaleString()}
                <div>
                  <button onClick={() => vote(p, true)}>Vote Yes</button>
                  <button onClick={() => vote(p, false)}>Vote No</button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
