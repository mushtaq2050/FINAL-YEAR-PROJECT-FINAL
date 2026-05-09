export const predictGenes = (sequence, minLength = 300) => {
  const startCodon = "ATG";
  const stopCodons = ["TAA", "TAG", "TGA"];
  const genes = [];

  const seq = sequence.toUpperCase().replace(/[^ATGC]/g, "");

  for (let frame = 0; frame < 3; frame++) {
    for (let i = frame; i < seq.length - 2; i += 3) {
      const codon = seq.slice(i, i + 3);

      if (codon === startCodon) {
        for (let j = i + 3; j < seq.length - 2; j += 3) {
          const stopCodon = seq.slice(j, j + 3);

          if (stopCodons.includes(stopCodon)) {
            const geneSeq = seq.slice(i, j + 3);
            const geneLength = geneSeq.length;

            if (geneLength >= minLength) {
              genes.push({
                geneId: `GENE_${genes.length + 1}`,
                start: i + 1,
                end: j + 3,
                length: geneLength,
                strand: "+",
                sequence: geneSeq,
              });
            }

            i = j;
            break;
          }
        }
      }
    }
  }

  return genes;
};