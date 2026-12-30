
import { useState } from "react";
import { getVotingContract } from "./contract";
import "./AdminPanel.css";

function AdminPanel() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [voterAddress, setVoterAddress] = useState("");

  async function addCandidate(event) {
    event.preventDefault();

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const voting = await getVotingContract();

      await voting.methods.addCandidate(name, description).send({
        from: accounts[0],
        gas: 150000,
        gasPrice: "20000000000",
      });

      alert("Candidate added successfully!");
      setName("");
      setDescription("");
    } catch (error) {
      console.error("Failed to add candidate:", error);
      alert(error.message);
    }
  }

  async function registerVoter(event) {
    event.preventDefault();

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const voting = await getVotingContract();

      await voting.methods.registerVoter(voterAddress).send({
        from: accounts[0],
        gas: 100000,
        gasPrice: "20000000000",
      });

      alert("Voter registered successfully!");
      setVoterAddress("");
    } catch (error) {
      console.error("Failed to register voter:", error);
      alert(error.message);
    }
  }

  async function startElection() {
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const voting = await getVotingContract();

      await voting.methods.startElection().send({
        from: accounts[0],
        gas: 100000,
        gasPrice: "20000000000",
      });

      alert("Election started successfully!");
    } catch (error) {
      console.error("Failed to start election:", error);
      alert(error.message);
    }
  }

  async function endElection() {
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const voting = await getVotingContract();

      await voting.methods.endElection().send({
        from: accounts[0],
        gas: 100000,
        gasPrice: "20000000000",
      });

      alert("Election ended successfully!");
    } catch (error) {
      console.error("Failed to end election:", error);
      alert(error.message);
    }
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div>
          <p className="admin-subtitle">VOTECHAIN MANAGEMENT</p>
          <h2>Admin Dashboard</h2>
          <p>Manage candidates, voters, and election activities.</p>
        </div>
        <div className="admin-icon">⚙️</div>
      </div>

      <div className="admin-grid">
        <section className="admin-card">
          <h3>👤 Add Candidate</h3>
          <p className="card-description">
            Add a new candidate to the election.
          </p>

          <form onSubmit={addCandidate}>
            <div className="form-group">
              <label>Candidate Name</label>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter candidate name"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Enter candidate description"
                rows="4"
                required
              />
            </div>

            <button className="admin-btn primary-btn" type="submit">
              Add Candidate
            </button>
          </form>
        </section>

        <section className="admin-card">
          <h3>🔐 Register Voter</h3>
          <p className="card-description">
            Authorize a wallet address to participate in voting.
          </p>

          <form onSubmit={registerVoter}>
            <div className="form-group">
              <label>Voter Wallet Address</label>
              <input
                type="text"
                value={voterAddress}
                onChange={(event) => setVoterAddress(event.target.value)}
                placeholder="Enter voter wallet address"
                required
              />
            </div>

            <button className="admin-btn primary-btn" type="submit">
              Register Voter
            </button>
          </form>
        </section>

        <section className="admin-card election-card">
          <h3>🗳️ Election Control</h3>
          <p className="card-description">
            Control the election lifecycle.
          </p>

          <div className="control-buttons">
            <button
              className="admin-btn start-btn"
              type="button"
              onClick={startElection}
            >
              Start Election
            </button>

            <button
              className="admin-btn end-btn"
              type="button"
              onClick={endElection}
            >
              End Election
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminPanel;
