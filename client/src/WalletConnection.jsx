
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
    <section className="wallet-panel" aria-label="Wallet connection">
      {!account ? (
        <>
          <div className="wallet-copy">
            <span className="wallet-label">WALLET</span>
            <span className="wallet-hint">Connect to view your election</span>
          </div>
          <button className="connect-button" onClick={connectWallet}>
            <span className="connect-dot" aria-hidden="true" />
            Connect wallet
          </button>
        </>
      ) : (
        <div className="wallet-connected">
          <div className="wallet-connected-heading">
            <span className="wallet-label">CONNECTED WALLET</span>
            <span className="connection-indicator">
              <span className="connect-dot" aria-hidden="true" />
              Connected
            </span>
          </div>
          <p className="wallet-account">{account}</p>
          <div className="wallet-details">
            <span>Chain ID <strong>{chainId}</strong></span>
            <span>
              Election{" "}
              <strong className="wallet-election-status">
                {electionEnded
                  ? "Ended"
                  : electionStarted
                  ? "In progress"
                  : "Not started"}
              </strong>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

export default WalletConnection;
