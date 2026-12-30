
import { useEffect, useState } from "react";
import { getVotingContract } from "./contract";

function CandidateList() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [account, setAccount] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [electionStarted, setElectionStarted] = useState(false);
  const [electionEnded, setElectionEnded] = useState(false);

  async function loadCandidates() {
    try {
      const voting = await getVotingContract();

      // Get the currently selected MetaMask account
      const accounts = await window.ethereum.request({
        method: "eth_accounts",
      });

      const currentAccount = accounts[0] || "";
      setAccount(currentAccount);

      // Read election status
      const started = await voting.methods
        .electionStarted()
        .call();

      const ended = await voting.methods
        .electionEnded()
        .call();

      setElectionStarted(started);
      setElectionEnded(ended);

      // Check voter eligibility
      if (currentAccount) {
        const registered = await voting.methods
          .isRegisteredVoter(currentAccount)
          .call();

        const voted = await voting.methods
          .hasVoted(currentAccount)
          .call();

        setIsRegistered(registered);
        setHasVoted(voted);
      } else {
        setIsRegistered(false);
        setHasVoted(false);
      }

      // Get candidate count
      const count = await voting.methods
        .getCandidateCount()
        .call();

      const candidateList = [];

      // Retrieve each candidate
      for (let i = 0; i < Number(count); i++) {
        const candidate = await voting.methods
          .getCandidate(i)
          .call();

        candidateList.push({
          id: Number(candidate.id),
          name: candidate.name,
          description: candidate.description,
          voteCount: Number(candidate.voteCount),
        });
      }

      setCandidates(candidateList);

    } catch (error) {
      console.error("Failed to load candidates:", error);
    } finally {
      setLoading(false);
    }
  }

  async function castVote(candidateId) {
    try {
      // Request the selected MetaMask account
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const currentAccount = accounts[0];

      const voting = await getVotingContract();

      // Submit the vote transaction
      await voting.methods
        .vote(candidateId)
        .send({
          from: currentAccount,
          gas: 150000,
          gasPrice: "20000000000",
        });

      alert("Your vote was submitted successfully!");

      // Reload blockchain data
      await loadCandidates();

    } catch (error) {
      console.error("Voting failed:", error);
      alert(error.message);
    }
  }

  useEffect(() => {
    loadCandidates();
  }, []);

  if (loading) {
    return <p>Loading candidates...</p>;
  }

  return (
    <div>
      <h2>Election Candidates</h2>

      <p>Connected Wallet: {account || "Not connected"}</p>

      <p>
        Election Status:{" "}
        {electionEnded
          ? "Ended"
          : electionStarted
          ? "Started"
          : "Not started"}
      </p>

      {!account ? (
        <p>Please connect your MetaMask wallet.</p>
      ) : !isRegistered ? (
        <p>Your wallet is not registered to vote.</p>
      ) : hasVoted ? (
        <p>You have already voted.</p>
      ) : null}

      {candidates.length === 0 ? (
        <p>No candidates available.</p>
      ) : (
        candidates.map((candidate) => (
          <div key={candidate.id}>
            <h3>{candidate.name}</h3>
            <p>{candidate.description}</p>
            <p>Votes: {candidate.voteCount}</p>

            <button
              onClick={() => castVote(candidate.id)}
              disabled={
                !account ||
                !isRegistered ||
                hasVoted ||
                !electionStarted ||
                electionEnded
              }
            >
              Vote for {candidate.name}
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default CandidateList;
