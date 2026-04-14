import "./Results.css";
import ResultCard from "../components/ResultCard";

export default function Results() {
  const summary = {
    totalOrfs: 24,
    annotatedGenes: 18,
    detectedMutations: 5,
  };

  const orfResults = [
    { id: "ORF001", start: 120, end: 560, strand: "+" },
    { id: "ORF002", start: 890, end: 1450, strand: "-" },
    { id: "ORF003", start: 1600, end: 2100, strand: "+" },
  ];

  const annotationResults = [
    { gene: "geneA", function: "ATP-binding protein", confidence: "High" },
    { gene: "geneB", function: "Membrane transporter", confidence: "Medium" },
    { gene: "geneC", function: "DNA helicase", confidence: "High" },
  ];

  const mutationResults = [
    { position: 245, reference: "A", mutant: "G", effect: "Missense" },
    { position: 678, reference: "T", mutant: "C", effect: "Silent" },
    { position: 1204, reference: "G", mutant: "A", effect: "Nonsense" },
  ];

  return (
    <div className="results-page">
      <div className="results-header">
        <h1 className="results-title">Analysis Results</h1>
        <p className="results-subtitle">
          View genome annotation, ORFs, and detected mutations.
        </p>
      </div>

      <div className="results-summary">
        <div className="results-summary-card">
          <h3>Total ORFs</h3>
          <p>{summary.totalOrfs}</p>
        </div>

        <div className="results-summary-card">
          <h3>Annotated Genes</h3>
          <p>{summary.annotatedGenes}</p>
        </div>

        <div className="results-summary-card">
          <h3>Detected Mutations</h3>
          <p>{summary.detectedMutations}</p>
        </div>
      </div>

      <div className="results-container">
        <ResultCard title="ORF Detection Results">
          <table>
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
        </ResultCard>

        <ResultCard title="Functional Annotation Results">
          <table>
            <thead>
              <tr>
                <th>Gene</th>
                <th>Function</th>
                <th>Confidence</th>
              </tr>
            </thead>
            <tbody>
              {annotationResults.map((item, index) => (
                <tr key={index}>
                  <td>{item.gene}</td>
                  <td>{item.function}</td>
                  <td>{item.confidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ResultCard>

        <ResultCard title="Mutation Detection Results">
          <table>
            <thead>
              <tr>
                <th>Position</th>
                <th>Reference</th>
                <th>Mutant</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              {mutationResults.map((mutation, index) => (
                <tr key={index}>
                  <td>{mutation.position}</td>
                  <td>{mutation.reference}</td>
                  <td>{mutation.mutant}</td>
                  <td>{mutation.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ResultCard>
      </div>
    </div>
  );
}