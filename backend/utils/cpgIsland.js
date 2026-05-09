export const detectCpGIslands = (sequence, windowSize = 100, stepSize = 50) => {
  const seq = sequence.toUpperCase().replace(/[^ATGC]/g, "");
  const rawIslands = [];

  for (let i = 0; i <= seq.length - windowSize; i += stepSize) {
    const window = seq.slice(i, i + windowSize);

    const cCount = (window.match(/C/g) || []).length;
    const gCount = (window.match(/G/g) || []).length;
    const cgCount = (window.match(/CG/g) || []).length;

    const gcContent = ((cCount + gCount) / windowSize) * 100;
    const expectedCpG = (cCount * gCount) / windowSize;
    const observedExpectedRatio =
      expectedCpG > 0 ? cgCount / expectedCpG : 0;

    if (gcContent >= 50 && observedExpectedRatio >= 0.6) {
      rawIslands.push({
        start: i,
        end: i + windowSize,
      });
    }
  }

  // 🔗 Merge overlapping regions
  const merged = [];
  rawIslands.sort((a, b) => a.start - b.start);

  for (const island of rawIslands) {
    if (!merged.length || island.start > merged[merged.length - 1].end) {
      merged.push({ ...island });
    } else {
      merged[merged.length - 1].end = Math.max(
        merged[merged.length - 1].end,
        island.end
      );
    }
  }

  // 📊 Final formatting
  return merged.map((island, idx) => {
    const region = seq.slice(island.start, island.end);

    const cCount = (region.match(/C/g) || []).length;
    const gCount = (region.match(/G/g) || []).length;
    const cgCount = (region.match(/CG/g) || []).length;

    const length = region.length;
    const gcContent = ((cCount + gCount) / length) * 100;
    const expectedCpG = (cCount * gCount) / length;
    const observedExpectedRatio =
      expectedCpG > 0 ? cgCount / expectedCpG : 0;

    return {
      islandId: `CpG_${idx + 1}`,
      start: island.start + 1,
      end: island.end,
      length,
      gcContent: gcContent.toFixed(2),
      observedExpectedRatio: observedExpectedRatio.toFixed(2),
    };
  });
};