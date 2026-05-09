import { useEffect, useState } from "react";
import "./Results.css";
import ResultCard from "../components/ResultCard";
import GenomeVisualization from "../components/GenomeVisualization";

export default function Results() {
  const [analysis, setAnalysis] = useState(null);
  const [geneResult, setGeneResult] = useState(null);
  const [mutationResult, setMutationResult] = useState(null);
  const [annotationLoading, setAnnotationLoading] = useState(false);

  useEffect(() => {
    fetchCurrentAnalysis();
  }, []);

  const fetchCurrentAnalysis = async () => {
    try {
      const token = localStorage.getItem("token");
      const analysisId = localStorage.getItem("currentAnalysisId");

      if (!analysisId) return;

      const res = await fetch(
        `http://localhost:5000/api/genome/analysis/${analysisId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) return;

      setAnalysis(data);

      if (data.analysisType === "single") {
        setGeneResult(data.result);

        const hasPendingAnnotations = data.result.annotations?.some(
          (item) => item.status === "pending"
        );

        if (hasPendingAnnotations) {
          runNCBIAnnotation(data._id, data.result);
        }
      }

      if (data.analysisType === "mutation") {
        setMutationResult(data.result);
      }
    } catch (error) {
      console.log("Result fetch failed:", error.message);
    }
  };

  const runNCBIAnnotation = async (analysisId, currentGeneResult) => {
    if (!currentGeneResult?.genesForAnnotation?.length) return;

    try {
      setAnnotationLoading(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/genome/annotate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          analysisId,
          genesForAnnotation: currentGeneResult.genesForAnnotation,
        }),
      });

      const data = await res.json();

      if (!res.ok) return;

      const updatedGeneResult = {
        ...currentGeneResult,
        annotations: data.annotations,
        totalAnnotatedGenes: data.totalAnnotatedGenes,
      };

      setGeneResult(updatedGeneResult);

      setAnalysis((prev) =>
        prev
          ? {
              ...prev,
              status: "Completed",
              result: updatedGeneResult,
            }
          : prev
      );

      // refresh from database after save
      setTimeout(() => {
        fetchCurrentAnalysis();
      }, 500);
    } catch (error) {
      console.log("NCBI annotation failed:", error.message);
    } finally {
      setAnnotationLoading(false);
    }
  };

  const downloadResult = () => {
    if (!analysis) return;

    const result = analysis.result;

    let fileData = "";
    fileData += "Genome Annotation Portal (GAP)\n";
    fileData += "Analysis Report\n";
    fileData += "==============================\n\n";
    fileData += `Analysis Title: ${analysis.title}\n`;
    fileData += `Analysis Type: ${analysis.analysisType}\n`;
    fileData += `Status: ${analysis.status}\n`;
    fileData += `Date: ${new Date(analysis.createdAt).toLocaleString()}\n\n`;

    if (analysis.analysisType === "single") {
      fileData += "ORF Prediction Results\n";
      fileData += "------------------------------\n";

      if (result.orfs?.length > 0) {
        result.orfs.forEach((orf) => {
          fileData += `Gene ID: ${orf.geneId}\n`;
          fileData += `Start Position: ${orf.start}\n`;
          fileData += `End Position: ${orf.end}\n`;
          fileData += `Length: ${orf.length}\n`;
          fileData += `Strand: ${orf.strand}\n\n`;
        });
      } else {
        fileData += "No ORFs found.\n\n";
      }

      fileData += "Gene Function Annotation\n";
      fileData += "------------------------------\n";

      if (result.annotations?.length > 0) {
        result.annotations.forEach((gene) => {
          fileData += `Gene ID: ${gene.geneId}\n`;
          fileData += `Function: ${gene.function}\n`;
          fileData += `Source: ${gene.source || "-"}\n`;
          fileData += `Confidence: ${gene.confidence || "-"}\n\n`;
        });
      } else {
        fileData += "No annotations available.\n\n";
      }

      fileData += "Codon Usage Analysis\n";
      fileData += "------------------------------\n";
      fileData += `Total Codons: ${result.codonAnalysis?.totalCodons || 0}\n\n`;

      result.codonAnalysis?.codonUsage?.forEach((codon) => {
        fileData += `${codon.codon} | Count: ${codon.count} | Frequency: ${codon.frequency}%\n`;
      });

      fileData += "\nCpG Island Detection\n";
      fileData += "------------------------------\n";
      fileData += `Total CpG Islands: ${result.cpgAnalysis?.totalCpGIslands || 0}\n\n`;

      result.cpgAnalysis?.islands?.forEach((island) => {
        fileData += `${island.islandId} | Start: ${island.start} | End: ${island.end} | Length: ${island.length} | GC Content: ${island.gcContent}% | O/E: ${island.observedExpectedRatio}\n`;
      });
    }

    if (analysis.analysisType === "mutation") {
      fileData += "Mutation Detection Results\n";
      fileData += "------------------------------\n";
      fileData += `Total Mutations: ${result.totalMutations}\n\n`;

      if (result.mutations?.length > 0) {
        result.mutations.forEach((mutation) => {
          fileData += `Position: ${mutation.position} | Reference: ${mutation.reference} | Mutant: ${mutation.mutant}\n`;
        });
      } else {
        fileData += "No mutations detected.\n";
      }
    }

    const blob = new Blob([fileData], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${analysis.title.replaceAll(" ", "_")}_report.txt`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const topCodons =
    geneResult?.codonAnalysis?.codonUsage?.slice(0, 15) || [];

  return (
    <div className="results-page">
      <div className="results-header">
        <h1 className="results-title">Analysis Results</h1>
        <p className="results-subtitle">
          View saved analysis results for the logged-in user.
        </p>

        {analysis && (
          <button className="download-btn" onClick={downloadResult}>
            Download Result
          </button>
        )}
      </div>

      <div className="results-summary">
        <div className="results-summary-card">
          <h3>Predicted Genes</h3>
          <p>{geneResult ? geneResult.totalOrfs : 0}</p>
        </div>

        <div className="results-summary-card">
          <h3>Annotated Genes</h3>
          <p>{geneResult ? geneResult.totalAnnotatedGenes : 0}</p>
        </div>

        <div className="results-summary-card">
          <h3>CpG Islands</h3>
          <p>
            {geneResult?.cpgAnalysis
              ? geneResult.cpgAnalysis.totalCpGIslands
              : 0}
          </p>
        </div>

        <div className="results-summary-card">
          <h3>Detected Mutations</h3>
          <p>{mutationResult ? mutationResult.totalMutations : 0}</p>
        </div>
      </div>

      <div className="results-container">
        {geneResult && (
          <ResultCard title="Genome Visualization">
            <GenomeVisualization geneResult={geneResult} />
          </ResultCard>
        )}

        <ResultCard title="Gene Prediction Results">
          {geneResult ? (
            <table>
              <thead>
                <tr>
                  <th>Gene ID</th>
                  <th>Start Position</th>
                  <th>End Position</th>
                  <th>Length</th>
                  <th>Strand</th>
                </tr>
              </thead>

              <tbody>
                {geneResult.orfs.length > 0 ? (
                  geneResult.orfs.map((orf) => (
                    <tr key={orf.geneId}>
                      <td>{orf.geneId}</td>
                      <td>{orf.start}</td>
                      <td>{orf.end}</td>
                      <td>{orf.length}</td>
                      <td>{orf.strand}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No ORFs found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          ) : (
            <p>No ORF prediction result available for this analysis.</p>
          )}
        </ResultCard>

        <ResultCard title="Gene Function Annotation">
          {geneResult ? (
            <>
              {annotationLoading && (
                <p className="annotation-message">
                  NCBI BLAST annotation is running. Gene functions will appear
                  here when NCBI returns the results.
                </p>
              )}

              <table>
                <thead>
                  <tr>
                    <th>Gene ID</th>
                    <th>Predicted Function</th>
                    <th>Source</th>
                    <th>Confidence</th>
                  </tr>
                </thead>

                <tbody>
                  {geneResult.annotations.length > 0 ? (
                    geneResult.annotations.map((gene) => (
                      <tr key={gene.geneId}>
                        <td>{gene.geneId}</td>
                        <td>{gene.function}</td>
                        <td>{gene.source || "-"}</td>
                        <td>{gene.confidence || "Pending"}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4">No gene annotations available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </>
          ) : (
            <p>No gene function annotation available for this analysis.</p>
          )}
        </ResultCard>

        <ResultCard title="Codon Usage Analysis">
          {geneResult?.codonAnalysis ? (
            <>
              <p>
                <strong>Total Codons:</strong>{" "}
                {geneResult.codonAnalysis.totalCodons}
              </p>

              <table>
                <thead>
                  <tr>
                    <th>Codon</th>
                    <th>Count</th>
                    <th>Frequency (%)</th>
                  </tr>
                </thead>

                <tbody>
                  {topCodons.length > 0 ? (
                    topCodons.map((item) => (
                      <tr key={item.codon}>
                        <td>{item.codon}</td>
                        <td>{item.count}</td>
                        <td>{item.frequency}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3">No codon usage data available.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </>
          ) : (
            <p>No codon usage analysis available for this analysis.</p>
          )}
        </ResultCard>

        <ResultCard title="CpG Island Detection">
          {geneResult?.cpgAnalysis ? (
            <>
              <p>
                <strong>Total CpG Islands:</strong>{" "}
                {geneResult.cpgAnalysis.totalCpGIslands}
              </p>

              <table>
                <thead>
                  <tr>
                    <th>CpG ID</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Length</th>
                    <th>GC Content (%)</th>
                    <th>Observed/Expected</th>
                  </tr>
                </thead>

                <tbody>
                  {geneResult.cpgAnalysis.islands.length > 0 ? (
                    geneResult.cpgAnalysis.islands.map((island) => (
                      <tr key={island.islandId}>
                        <td>{island.islandId}</td>
                        <td>{island.start}</td>
                        <td>{island.end}</td>
                        <td>{island.length}</td>
                        <td>{island.gcContent}</td>
                        <td>{island.observedExpectedRatio}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">No CpG islands detected.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </>
          ) : (
            <p>No CpG island analysis available for this analysis.</p>
          )}
        </ResultCard>

        <ResultCard title="Mutation Detection Results">
          {mutationResult ? (
            <>
              <p>
                <strong>Total Mutations:</strong>{" "}
                {mutationResult.totalMutations}
              </p>

              <table>
                <thead>
                  <tr>
                    <th>Position</th>
                    <th>Reference</th>
                    <th>Mutant</th>
                  </tr>
                </thead>

                <tbody>
                  {mutationResult.mutations.length > 0 ? (
                    mutationResult.mutations.map((mutation, index) => (
                      <tr key={index}>
                        <td>{mutation.position}</td>
                        <td>{mutation.reference}</td>
                        <td>{mutation.mutant}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3">No mutations detected.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </>
          ) : (
            <p>No mutation result available for this analysis.</p>
          )}
        </ResultCard>
      </div>
    </div>
  );
}