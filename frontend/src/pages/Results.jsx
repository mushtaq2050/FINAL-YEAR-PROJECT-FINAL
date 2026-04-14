import "./Results.css";

export default function Results() {
  const orfResults = [
    { id: "ORF-001", start: 120, end: 450, strand: "+" },
    { id: "ORF-002", start: 600, end: 980, strand: "-" },
  ];

  const annotations = [
    { gene: "GeneA", function: "ATP binding protein", score: "95%" },
    { gene: "GeneB", function: "Transport protein", score: "89%" },
  ];

  const mutations = [
    { position: 145, reference: "A", mutant: "G", type: "SNP" },
    { position: 712, reference: "C", mutant: "T", type: "SNP" },
  ];

  return (
    <div className="results">
      <div className="results-header">
        <h1 className="results-title">Analysis Results</h1>
        <p className="results-subtitle">
          View predicted ORFs, functional annotations, and mutation details.
        </p>
      </div>

      <div className="results-section">
        <h2>ORF Detection Results</h2>
        <div className="results-table-wrapper">
          <table className="results-table">
            <thead>
              <tr>
                <th>ORF ID</th>
                <th>Start</th>
                <th>End</th>
                <th>Strand</th>
              </tr>
            </thead>
            <tbody>
              {orfResults.map((orf) => (
                <tr key={orf.id}>
                  <td>{orf.id}</td>
                  <td>{orf.start}</td>
                  <td>{orf.end}</td>
                  <td>{orf.strand}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="results-section">
        <h2>Functional Annotation</h2>
        <div className="results-table-wrapper">
          <table className="results-table">
            <thead>
              <tr>
                <th>Gene</th>
                <th>Predicted Function</th>
                <th>Confidence Score</th>
              </tr>
            </thead>
            <tbody>
              {annotations.map((item, index) => (
                <tr key={index}>
                  <td>{item.gene}</td>
                  <td>{item.function}</td>
                  <td>{item.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="results-section">
        <h2>Mutation Detection</h2>
        <div className="results-table-wrapper">
          <table className="results-table">
            <thead>
              <tr>
                <th>Position</th>
                <th>Reference</th>
                <th>Mutant</th>
                <th>Type</th>
              </tr>
            </thead>
            <tbody>
              {mutations.map((mutation, index) => (
                <tr key={index}>
                  <td>{mutation.position}</td>
                  <td>{mutation.reference}</td>
                  <td>{mutation.mutant}</td>
                  <td>{mutation.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}