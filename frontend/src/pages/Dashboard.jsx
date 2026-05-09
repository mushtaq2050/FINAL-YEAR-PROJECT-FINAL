import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [analyses, setAnalyses] = useState([]);

  useEffect(() => {
    fetchProfile();
    fetchAnalyses();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/user/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data);
      }
    } catch (error) {
      console.log("Profile fetch failed:", error.message);
    }
  };

  const fetchAnalyses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/genome/my-analyses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setAnalyses(data);
      }
    } catch (error) {
      console.log("Analysis fetch failed:", error.message);
    }
  };

  const totalAnalyses = analyses.length;

  const totalOrfs = analyses.reduce((total, analysis) => {
    return total + (analysis.result?.totalOrfs || 0);
  }, 0);

  const totalAnnotatedGenes = analyses.reduce((total, analysis) => {
    return total + (analysis.result?.totalAnnotatedGenes || 0);
  }, 0);

  const totalMutations = analyses.reduce((total, analysis) => {
    return total + (analysis.result?.totalMutations || 0);
  }, 0);

  const handleViewResult = (analysisId) => {
    localStorage.setItem("currentAnalysisId", analysisId);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <p className="dashboard-subtitle">
          Welcome {user?.name ? user.name : "to your Genome Annotation Portal dashboard"}.
        </p>
      </div>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Analyses</h3>
          <p>{totalAnalyses}</p>
        </div>

        <div className="dashboard-card">
          <h3>Predicted Genes</h3>
          <p>{totalOrfs}</p>
        </div>

        <div className="dashboard-card">
          <h3>Annotated Genes</h3>
          <p>{totalAnnotatedGenes}</p>
        </div>

        <div className="dashboard-card">
          <h3>Mutations</h3>
          <p>{totalMutations}</p>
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
                <th>Analysis</th>
                <th>Type</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {analyses.length > 0 ? (
                analyses.map((analysis) => (
                  <tr key={analysis._id}>
                    <td>{analysis.title}</td>
                    <td>{analysis.analysisType}</td>
                    <td>{analysis.status}</td>
                    <td>{new Date(analysis.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Link
                        to="/results"
                        onClick={() => handleViewResult(analysis._id)}
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No analysis performed yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}