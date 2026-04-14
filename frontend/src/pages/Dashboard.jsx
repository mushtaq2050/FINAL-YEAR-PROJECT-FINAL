import "./Dashboard.css";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome to the Genome Annotation Portal
        </p>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Analyses</h3>
          <p>12</p>
        </div>

        <div className="dashboard-card">
          <h3>Completed</h3>
          <p>8</p>
        </div>

        <div className="dashboard-card">
          <h3>Running</h3>
          <p>3</p>
        </div>

        <div className="dashboard-card">
          <h3>Pending</h3>
          <p>1</p>
        </div>
      </div>

      <div className="dashboard-actions">
        <h2>Quick Actions</h2>
        <div className="dashboard-action-buttons">
          <Link to="/upload" className="dashboard-btn">
            Upload New Genome
          </Link>
          <Link to="/results" className="dashboard-btn">
            View Results
          </Link>
          <Link to="/profile" className="dashboard-btn">
            My Profile
          </Link>
        </div>
      </div>

      <div className="dashboard-recent">
        <h2>Recent Analyses</h2>

        <div className="dashboard-table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Genome File</th>
                <th>Status</th>
                <th>Date</th>
                <th>Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>sample_genome_1.fasta</td>
                <td>Completed</td>
                <td>2026-04-01</td>
                <td>
                  <Link to="/results">View</Link>
                </td>
              </tr>
              <tr>
                <td>sample_genome_2.fasta</td>
                <td>Running</td>
                <td>2026-04-03</td>
                <td>
                  <Link to="/status">Track</Link>
                </td>
              </tr>
              <tr>
                <td>mutant_sequence.fasta</td>
                <td>Pending</td>
                <td>2026-04-05</td>
                <td>
                  <Link to="/status">Track</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}