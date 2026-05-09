import { useEffect, useState } from "react";
import "./Profile.css";

export default function Profile() {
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

  const singleAnalyses = analyses.filter(
    (analysis) => analysis.analysisType === "single"
  ).length;

  const mutationAnalyses = analyses.filter(
    (analysis) => analysis.analysisType === "mutation"
  ).length;

  const totalOrfs = analyses.reduce((total, analysis) => {
    return total + (analysis.result?.totalOrfs || 0);
  }, 0);

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1 className="profile-title">User Profile</h1>
        <p className="profile-subtitle">
          Manage your account details and view your genome analysis activity.
        </p>
      </div>

      <div className="profile-main-card">
        <div className="profile-avatar">
          {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>

        <div className="profile-user-info">
          <h2>{user?.name || "Loading..."}</h2>
          <p>{user?.email || "Loading email..."}</p>
          <span className="profile-badge">Active Researcher</span>
        </div>
      </div>

      <div className="profile-stats-grid">
        <div className="profile-stat-card">
          <h3>Total Analyses</h3>
          <p>{totalAnalyses}</p>
        </div>

        <div className="profile-stat-card">
          <h3>Single Genome</h3>
          <p>{singleAnalyses}</p>
        </div>

        <div className="profile-stat-card">
          <h3>Mutation Tests</h3>
          <p>{mutationAnalyses}</p>
        </div>

        <div className="profile-stat-card">
          <h3>Predicted Genes</h3>
          <p>{totalOrfs}</p>
        </div>
      </div>

      <div className="profile-details-grid">
        <div className="profile-card">
          <h2>Account Information</h2>

          <div className="profile-detail-row">
            <span>Full Name</span>
            <strong>{user?.name || "Loading..."}</strong>
          </div>

          <div className="profile-detail-row">
            <span>Email Address</span>
            <strong>{user?.email || "Loading..."}</strong>
          </div>

          <div className="profile-detail-row">
            <span>Account Status</span>
            <strong className="status-active">Active</strong>
          </div>
        </div>

        <div className="profile-card">
          <h2>Project Activity</h2>

          <div className="profile-detail-row">
            <span>Last Analysis</span>
            <strong>
              {analyses.length > 0
                ? new Date(analyses[0].createdAt).toLocaleDateString()
                : "No analysis yet"}
            </strong>
          </div>

          <div className="profile-detail-row">
            <span>Recent Result Type</span>
            <strong>
              {analyses.length > 0 ? analyses[0].analysisType : "N/A"}
            </strong>
          </div>

          <div className="profile-detail-row">
            <span>Platform</span>
            <strong>Genome Annotation Portal</strong>
          </div>
        </div>
      </div>
    </div>
  );
}