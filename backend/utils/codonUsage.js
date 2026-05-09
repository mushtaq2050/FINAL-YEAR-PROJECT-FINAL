export const analyzeCodonUsage = (sequence) => {
  const seq = sequence.toUpperCase().replace(/[^ATGC]/g, "");
  const codonCounts = {};
  let totalCodons = 0;

  for (let i = 0; i < seq.length - 2; i += 3) {
    const codon = seq.slice(i, i + 3);

    if (codon.length === 3) {
      codonCounts[codon] = (codonCounts[codon] || 0) + 1;
      totalCodons++;
    }
  }

  const codonUsage = Object.entries(codonCounts)
    .map(([codon, count]) => ({
      codon,
      count,
      frequency: totalCodons > 0 ? ((count / totalCodons) * 100).toFixed(2) : "0.00",
    }))
    .sort((a, b) => b.count - a.count);

  return {
    totalCodons,
    codonUsage,
  };
};