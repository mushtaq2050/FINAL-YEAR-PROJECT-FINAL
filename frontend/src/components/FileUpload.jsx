import { useState } from "react";
import "./FileUpload.css";

export default function FileUpload({ onFileSelect }) {
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <div className="file-upload">
      <label className="file-upload-label">
        Upload Genome File (FASTA)
      </label>

      <input
        type="file"
        accept=".fasta,.fa,.txt"
        onChange={handleFileChange}
        className="file-upload-input"
      />

      {fileName && (
        <p className="file-upload-name">
          Selected File: <strong>{fileName}</strong>
        </p>
      )}
    </div>
  );
}