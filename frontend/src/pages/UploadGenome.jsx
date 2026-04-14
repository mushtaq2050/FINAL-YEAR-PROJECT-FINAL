import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UploadGenome.css";
import FileUpload from "../components/FileUpload";

export default function UploadGenome() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a genome file first.");
      return;
    }

    navigate("/status");
  };

  return (
    <div className="upload-genome">
      <div className="upload-header">
        <h1 className="upload-title">Upload Genome</h1>
        <p className="upload-subtitle">
          Upload your genome sequence file for analysis.
        </p>
      </div>

      <div className="upload-box">
        <form onSubmit={handleSubmit}>
          <FileUpload onFileSelect={handleFileSelect} />

          <button type="submit" className="upload-btn">
            Start Analysis
          </button>
        </form>
      </div>
    </div>
  );
}