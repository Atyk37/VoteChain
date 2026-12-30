
import { useState } from "react";
import { getVotingContract } from "./contract";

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

      await voting.methods
        .addCandidate(name, description)
        .send({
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

      await voting.methods
        .registerVoter(voterAddress)
        .send({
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

      await voting.methods
        .startElection()
        .send({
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
    <div>
      <h2>Admin Panel</h2>

      <h3>Add Candidate</h3>

      <form onSubmit={addCandidate}>
        <div>
          <label>Candidate Name</label>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter candidate name"
            required
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter candidate description"
            required
          />
        </div>

        <button type="submit">Add Candidate</button>
      </form>

      <hr />

      <h3>Register Voter</h3>

      <form onSubmit={registerVoter}>
        <div>
          <label>Voter Wallet Address</label>
          <input
            type="text"
            value={voterAddress}
            onChange={(event) => setVoterAddress(event.target.value)}
            placeholder="Enter voter wallet address"
            required
          />
        </div>

        <button type="submit">Register Voter</button>
      </form>

      <hr />

      <h3>Election Control</h3>

      <button onClick={startElection}>
        Start Election
      </button>
      
      <button onClick={endElection}>
        End Election
      </button>

    </div>
  );
}

export default AdminPanel;
