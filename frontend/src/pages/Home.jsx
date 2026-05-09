import "./Home.css";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="home">
      <section className="home-hero">
        <h1 className="home-title">Genome Annotation Portal</h1>
        <p className="home-subtitle">
          A web-based platform for gene prediction, functional annotation,
          mutation detection, codon usage analysis, CpG island detection, and
          genome visualization.
        </p>

        <div className="home-buttons">
          <Link to="/upload" className="home-btn primary-btn">
            Start Analysis
          </Link>

          {isLoggedIn ? (
            <button onClick={handleLogout} className="home-btn secondary-btn">
              Logout
            </button>
          ) : (
            <Link to="/login" className="home-btn secondary-btn">
              Login
            </Link>
          )}
        </div>
      </section>

      <section className="home-features">
        <h2 className="section-title">Core Features</h2>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Genome Upload</h3>
            <p>Upload FASTA files and validate genome sequence input.</p>
          </div>

          <div className="feature-card">
            <h3>ORF Detection</h3>
            <p>Identify open reading frames from uploaded genome sequences.</p>
          </div>

          <div className="feature-card">
            <h3>Gene Prediction</h3>
            <p>Predict genes using ORF-based gene prediction.</p>
          </div>

          <div className="feature-card">
            <h3>Functional Annotation</h3>
            <p>Annotate predicted genes using NCBI BLAST integration.</p>
          </div>

          <div className="feature-card">
            <h3>Mutation Detection</h3>
            <p>Compare reference and sample sequences for SNP detection.</p>
          </div>

          <div className="feature-card">
            <h3>Codon Usage Analysis</h3>
            <p>Calculate codon frequency and usage percentage from genome sequence.</p>
          </div>

          <div className="feature-card">
            <h3>CpG Island Detection</h3>
            <p>Detect CpG-rich regions using GC content and observed/expected ratio.</p>
          </div>

          <div className="feature-card">
            <h3>Genome Visualization</h3>
            <p>View genes and mutation positions through interactive charts.</p>
          </div>
        </div>
      </section>

      <section className="home-about">
        <h2 className="section-title">Why GAP?</h2>
        <p>
          GAP combines multiple genome analysis tasks into one platform. It
          helps students and researchers perform annotation more easily, quickly,
          and efficiently without using many separate tools.
        </p>
      </section>
    </div>
  );
}