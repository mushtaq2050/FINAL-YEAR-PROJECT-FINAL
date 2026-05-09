import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadGenome.css";

export default function UploadGenome() {
  const [mode, setMode] = useState("single");
  const [referenceFile, setReferenceFile] = useState(null);
  const [sampleFile, setSampleFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (mode === "single") {
      if (!sampleFile) {
        alert("Please upload genome file");
        return;
      }

      const formData = new FormData();
      formData.append("genome", sampleFile);

      try {
        setLoading(true);

        const res = await fetch("http://localhost:5000/api/genome/predict", {
          method: "POST",
          headers: getAuthHeaders(),
          body: formData,
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.message);
          return;
        }

        localStorage.setItem("currentAnalysisId", data.analysisId);
        navigate("/results");
      } catch (error) {
        alert("Error running genome analysis");
      } finally {
        setLoading(false);
      }

      return;
    }

    if (mode === "mutation") {
      if (!referenceFile || !sampleFile) {
        alert("Please upload both files");
        return;
      }

      const formData = new FormData();
      formData.append("reference", referenceFile);
      formData.append("sample", sampleFile);

      try {
        setLoading(true);

        const res = await fetch("http://localhost:5000/api/genome/mutation", {
          method: "POST",
          headers: getAuthHeaders(),
          body: formData,
        });

        const data = await res.json();

        if (!res.ok) {
          alert(data.message);
          return;
        }

        localStorage.setItem("currentAnalysisId", data.analysisId);
        navigate("/results");
      } catch (error) {
        alert("Error processing mutation analysis");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="upload-genome">
      <div className="upload-header">
        <h1 className="upload-title">Upload Genome</h1>
        <p className="upload-subtitle">
          Choose analysis mode and upload genome files.
        </p>
      </div>

      <div className="upload-box">
        <div className="upload-mode">
          <label>Select Mode:</label>

          <select
            value={mode}
            onChange={(e) => {
              setMode(e.target.value);
              setReferenceFile(null);
              setSampleFile(null);
            }}
          >
            <option value="single">Single Analysis</option>
            <option value="mutation">Mutation Detection</option>
          </select>
        </div>

        <form onSubmit={handleSubmit}>
          {mode === "single" && (
            <div className="upload-field">
              <label>Genome File</label>
              <input
                type="file"
                accept=".fasta,.fa,.txt"
                onChange={(e) => setSampleFile(e.target.files[0])}
              />
            </div>
          )}

          {mode === "mutation" && (
            <>
              <div className="upload-field">
                <label>Reference Genome</label>
                <input
                  type="file"
                  accept=".fasta,.fa,.txt"
                  onChange={(e) => setReferenceFile(e.target.files[0])}
                />
              </div>

              <div className="upload-field">
                <label>Sample Genome</label>
                <input
                  type="file"
                  accept=".fasta,.fa,.txt"
                  onChange={(e) => setSampleFile(e.target.files[0])}
                />
              </div>
            </>
          )}

          <button type="submit" className="upload-btn" disabled={loading}>
            {loading ? "Preparing Results..." : "Run Analysis"}
          </button>
        </form>
      </div>
    </div>
  );
}