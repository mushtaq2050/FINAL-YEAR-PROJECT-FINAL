import { Link } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const recentAnalyses = [
    {
      fileName: "sample_genome_1.fasta",
      status: "Completed",
      date: "2026-04-07",
    },
    {
      fileName: "bacteria_sequence.fa",
      status: "Running",
      date: "2026-04-08",
    },
    {
      fileName: "virus_sample.txt",
      status: "Pending",
      date: "2026-04-09",
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome to your Genome Annotation Portal dashboard.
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
            Upload Genome
          </Link>

          <Link to="/status" className="dashboard-btn">
            Track Progress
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
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {recentAnalyses.map((analysis, index) => (
                <tr key={index}>
                  <td>{analysis.fileName}</td>
                  <td>{analysis.status}</td>
                  <td>{analysis.date}</td>
                  <td>
                    <Link to="/results">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}