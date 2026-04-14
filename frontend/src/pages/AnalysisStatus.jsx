import { useNavigate } from "react-router-dom";
import "./AnalysisStatus.css";
import ProgressTracker from "../components/ProgressTracker";

export default function AnalysisStatus() {
  const navigate = useNavigate();

  const steps = [
    { name: "Genome Validation", status: "completed" },
    { name: "ORF Detection", status: "completed" },
    { name: "Gene Prediction", status: "running" },
    { name: "Functional Annotation", status: "pending" },
    { name: "Mutation Detection", status: "pending" },
    { name: "Visualization", status: "pending" },
  ];

  const handleViewResults = () => {
    navigate("/results");
  };

  return (
    <div className="analysis-status">
      <div className="analysis-status-header">
        <h1 className="analysis-status-title">Analysis Status</h1>
        <p className="analysis-status-subtitle">
          Track the progress of your genome annotation pipeline.
        </p>
      </div>

      <div className="analysis-status-box">
        <div className="analysis-status-summary">
          <h2>Current Job</h2>
          <p>
            <strong>Genome File:</strong> sample_genome_1.fasta
          </p>
          <p>
            <strong>Status:</strong> Running
          </p>
          <p>
            <strong>Started At:</strong> 2026-04-07 10:30 AM
          </p>
        </div>

        <ProgressTracker steps={steps} />

        <button className="status-btn" onClick={handleViewResults}>
          View Results
        </button>
      </div>
    </div>
  );
}