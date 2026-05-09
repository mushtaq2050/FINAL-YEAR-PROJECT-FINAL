import { useEffect, useState } from "react";
import "./AnalysisStatus.css";

export default function AnalysisStatus() {
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalysisStatus();

    const interval = setInterval(() => {
      fetchAnalysisStatus();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchAnalysisStatus = async () => {
    try {
      const token = localStorage.getItem("token");
      const analysisId = localStorage.getItem("currentAnalysisId");

      if (!analysisId) {
        setSteps([]);
        setLoading(false);
        return;
      }

      const res = await fetch(
        `http://localhost:5000/api/genome/analysis/${analysisId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const analysis = await res.json();

      if (!res.ok) {
        setLoading(false);
        return;
      }

      const result = analysis.result;

      if (analysis.analysisType === "single") {
        const annotationPending = result.annotations?.some(
          (item) => item.status === "pending"
        );

        const statusSteps = [
          { name: "Genome Validation", status: "completed" },
          {
            name: "ORF Detection",
            status: result.totalOrfs > 0 ? "completed" : "pending",
          },
          {
            name: "Gene Prediction",
            status: result.totalOrfs > 0 ? "completed" : "pending",
          },
          {
            name: "Functional Annotation",
            status: annotationPending ? "running" : "completed",
          },
          {
            name: "Codon Usage Analysis",
            status: result.codonAnalysis ? "completed" : "pending",
          },
          {
            name: "CpG Detection",
            status: result.cpgAnalysis ? "completed" : "pending",
          },
        ];

        setSteps(statusSteps);
      }

      if (analysis.analysisType === "mutation") {
        setSteps([
          { name: "Reference Genome Validation", status: "completed" },
          { name: "Sample Genome Validation", status: "completed" },
          { name: "Sequence Comparison", status: "completed" },
          { name: "Mutation Detection", status: "completed" },
          { name: "Result Generation", status: "completed" },
        ]);
      }

      setLoading(false);
    } catch (error) {
      console.log("Status fetch failed:", error.message);
      setLoading(false);
    }
  };

  return (
    <div className="analysis-status">
      <h1 className="analysis-status-title">Analysis Status</h1>

      {loading ? (
        <p className="status-empty">Loading analysis status...</p>
      ) : steps.length > 0 ? (
        <div className="status-list">
          {steps.map((step, index) => (
            <div key={index} className="status-item">
              <span>{step.name}</span>
              <span className={`status-badge ${step.status}`}>
                {step.status}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="status-empty">No analysis selected yet.</p>
      )}
    </div>
  );
}