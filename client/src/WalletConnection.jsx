
import { useState } from "react";
import { Web3 } from "web3";
import { getVotingContract } from "./contract";

function WalletConnection() {
  const [account, setAccount] = useState("");
  const [chainId, setChainId] = useState("");
  const [electionStarted, setElectionStarted] = useState(null);
  const [electionEnded, setElectionEnded] = useState(null);

  async function connectWallet() {
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const web3 = new Web3(window.ethereum);
      const networkId = await web3.eth.getChainId();

      setAccount(accounts[0]);
      setChainId(networkId.toString());

      const voting = await getVotingContract();

      const started = await voting.methods.electionStarted().call();
      const ended = await voting.methods.electionEnded().call();

      setElectionStarted(started);
      setElectionEnded(ended);

    } catch (error) {
      console.error("Connection failed:", error);
      alert(error.message);
    }
  }

  return (
    <div>
      <h2>VoteChain Wallet</h2>

      {!account ? (
        <button onClick={connectWallet}>
          Connect Wallet
        </button>
      ) : (
        <div>
          <p>Connected Account: {account}</p>
          <p>Chain ID: {chainId}</p>

          <h3>Election Status</h3>
          <p>Started: {String(electionStarted)}</p>
          <p>Ended: {String(electionEnded)}</p>
        </div>
      )}
    </div>
  );
}

export default WalletConnection;
