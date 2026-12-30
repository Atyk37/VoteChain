
import WalletConnection from "./WalletConnection";
import CandidateList from "./CandidateList";
import AdminPanel from "./AdminPanel";

function App() {
  return (
    <div>
      <h1>VoteChain</h1>

      <WalletConnection />

      <hr />

      <AdminPanel />

      <hr />

      <CandidateList />
    </div>
  );
}

export default App;
