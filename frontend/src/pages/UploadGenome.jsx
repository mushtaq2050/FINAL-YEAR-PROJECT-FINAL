import "./UploadGenome.css";

export default function UploadGenome() {
  return (
    <div className="upload-genome">
      <div className="upload-genome-header">
        <h1 className="upload-genome-title">Upload Genome</h1>
        <p className="upload-genome-subtitle">
          Upload your genome sequence file in FASTA format to begin analysis.
        </p>
      </div>

      <div className="upload-genome-box">
        <form className="upload-genome-form">
          <div className="upload-genome-form-group">
            <label>Genome Title</label>
            <input type="text" placeholder="Enter genome title" />
          </div>

          <div className="upload-genome-form-group">
            <label>Description</label>
            <textarea
              rows="4"
              placeholder="Enter short description about the genome"
            ></textarea>
          </div>

          <div className="upload-genome-form-group">
            <label>Upload FASTA File</label>
            <input type="file" accept=".fasta,.fa,.txt" />
          </div>

          <div className="upload-genome-note">
            <p>Accepted file types: .fasta, .fa, .txt</p>
            <p>Make sure your sequence follows FASTA format.</p>
          </div>

          <button type="submit" className="upload-genome-btn">
            Start Analysis
          </button>
        </form>
      </div>
    </div>
  );
}