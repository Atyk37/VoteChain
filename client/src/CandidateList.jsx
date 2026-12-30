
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
    return (
      <section className="candidates-section">
        <div className="loading-card" role="status">
          <span className="loading-spinner" aria-hidden="true" />
          Loading candidates...
        </div>
      </section>
    );
  }

  return (
    <section className="candidates-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">THE BALLOT</p>
          <h2>Election candidates</h2>
          <p className="section-description">
            Review the candidates and cast your vote when the election is open.
          </p>
        </div>
        <span
          className={`election-badge ${
            electionEnded
              ? "election-badge-ended"
              : electionStarted
              ? "election-badge-live"
              : "election-badge-pending"
          }`}
        >
          <span className="badge-dot" aria-hidden="true" />
          {electionEnded
            ? "Election ended"
            : electionStarted
            ? "Voting is open"
            : "Not started"}
        </span>
      </div>

      {!account ? (
        <p className="voter-notice">
          Connect your wallet to check your eligibility and vote.
        </p>
      ) : !isRegistered ? (
        <p className="voter-notice">
          This wallet is not registered to vote in this election.
        </p>
      ) : hasVoted ? (
        <p className="voter-notice voter-notice-success">
          Your vote has been recorded. Thank you for taking part.
        </p>
      ) : null}

      {candidates.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon" aria-hidden="true">◎</span>
          <h3>No candidates yet</h3>
          <p>Candidates will appear here once they have been added.</p>
        </div>
      ) : (
        <div className="candidate-grid">
          {candidates.map((candidate, index) => (
            <article className="candidate-card" key={candidate.id}>
              <div className="candidate-card-top">
                <span className="candidate-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="candidate-symbol" aria-hidden="true">
                  {candidate.name.slice(0, 1).toUpperCase()}
                </span>
              </div>
              <h3>{candidate.name}</h3>
              <p className="candidate-description">{candidate.description}</p>
              <div className="candidate-card-footer">
                <span className="vote-count">
                  <strong>{candidate.voteCount}</strong>
                  {candidate.voteCount === 1 ? " vote" : " votes"}
                </span>
                <button
                  className="vote-button"
                  onClick={() => castVote(candidate.id)}
                  disabled={
                    !account ||
                    !isRegistered ||
                    hasVoted ||
                    !electionStarted ||
                    electionEnded
                  }
                >
                  Cast vote <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default CandidateList;
