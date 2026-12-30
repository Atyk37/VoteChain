
import WalletConnection from "./WalletConnection";
import CandidateList from "./CandidateList";
import AdminPanel from "./AdminPanel";
import "./App.css";

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">V</div>
          <div>
            <p className="brand-name">VoteChain</p>
            <p className="brand-caption">Local election workspace</p>
          </div>
        </div>
        <WalletConnection />
      </header>

      <main className="main-content">
        {/* <section className="intro-panel" aria-labelledby="page-title">
          <div className="intro-copy">
            <p className="eyebrow">YOUR VOICE, ON CHAIN</p>
            <h1 id="page-title">Make every vote count.</h1>
            <p className="intro-description">
              A clear view of your election, candidates, and the tools to take part.
            </p>
          </div>
          <div className="intro-decoration" aria-hidden="true">
            <span className="decoration-orbit orbit-one" />
            <span className="decoration-orbit orbit-two" />
            <span className="decoration-core">V</span>
          </div>
        </section> */}

        <AdminPanel />
        <CandidateList />
      </main>

      <footer className="site-footer">
        <span>VoteChain</span>
        <span>Educational local voting demo</span>
      </footer>
    </div>
  );
}

export default App;
