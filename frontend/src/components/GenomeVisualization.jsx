import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function GenomeVisualization({ geneResult }) {
  if (!geneResult) return null;

  const genes = geneResult.orfs || [];
  const genomeLength = genes.length > 0 ? Math.max(...genes.map((g) => g.end)) : 1;

  const codonData =
    geneResult.codonAnalysis?.codonUsage
      ?.slice(0, 10)
      .map((c) => ({
        name: c.codon,
        value: Number(c.frequency),
      })) || [];

  return (
    <div className="visualization">
      <div className="viz-section">
        <h3>Genome Summary</h3>
        <p>
          <strong>Total Genes:</strong> {genes.length}
        </p>
        <p>
          <strong>Genome Length:</strong> {genomeLength} bp
        </p>
      </div>

      <div className="viz-section">
        <h3>Codon Usage Percentage</h3>

        {codonData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={codonData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#1e3a8a" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No codon usage data available for visualization.</p>
        )}
      </div>

      <div className="viz-section">
        <h3>Gene Position Map</h3>

        <div className="genome-track">
          {genes.map((gene) => {
            const left = (gene.start / genomeLength) * 100;
            const width = ((gene.end - gene.start + 1) / genomeLength) * 100;

            return (
              <div
                key={gene.geneId}
                className="gene-block"
                style={{
                  left: `${left}%`,
                  width: `${Math.max(width, 4)}%`,
                }}
                title={`${gene.geneId}: ${gene.start}-${gene.end}`}
              >
                <span className="gene-label">
                  {gene.geneId}
                  <br />
                  {gene.start}-{gene.end}
                </span>
              </div>
            );
          })}
        </div>
{/* 
        <table className="gene-viz-table">
          <thead>
            <tr>
              <th>Gene ID</th>
              <th>Start</th>
              <th>End</th>
              <th>Length</th>
            </tr>
          </thead>
          <tbody>
            {genes.map((gene) => (
              <tr key={gene.geneId}>
                <td>{gene.geneId}</td>
                <td>{gene.start}</td>
                <td>{gene.end}</td>
                <td>{gene.length}</td>
              </tr>
            ))}
          </tbody>
        </table> */}
      </div>
    </div>
  );
}