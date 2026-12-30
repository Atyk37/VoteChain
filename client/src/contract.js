
import { Web3 } from "web3";
import VotingJSON from "./contracts/Voting.json";

const CONTRACT_ADDRESS =
  "0x694094Ee451cBB8709d39cD620970377D3e99382";

export async function getVotingContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask is not installed.");
  }

  const web3 = new Web3(window.ethereum);

  const contract = new web3.eth.Contract(
    VotingJSON.abi,
    CONTRACT_ADDRESS
  );

  return contract;
}
