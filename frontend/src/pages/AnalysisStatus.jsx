import "./AnalysisStatus.css";

export default function AnalysisStatus() {
  const steps = [
    { name: "Genome Validation", status: "completed" },
    { name: "ORF Detection", status: "completed" },
    { name: "Gene Prediction", status: "running" },
    { name: "Functional Annotation", status: "pending" },
    { name: "Mutation Detection", status: "pending" },
    { name: "Visualization", status: "pending" },
  ];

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
          <p><strong>Genome File:</strong> sample_genome_1.fasta</p>
          <p><strong>Status:</strong> Running</p>
          <p><strong>Started At:</strong> 2026-04-07 10:30 AM</p>
        </div>

        <div className="analysis-status-progress">
          <h2>Pipeline Progress</h2>
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <p className="progress-text">50% Completed</p>
        </div>

        <div className="analysis-status-steps">
          <h2>Steps</h2>
          {steps.map((step, index) => (
            <div key={index} className={`status-step ${step.status}`}>
              <span className="step-name">{step.name}</span>
              <span className="step-status">{step.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}