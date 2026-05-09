export const detectMutations = (refSeq, sampleSeq) => {
  const mutations = [];

  const minLength = Math.min(refSeq.length, sampleSeq.length);

  for (let i = 0; i < minLength; i++) {
    if (refSeq[i] !== sampleSeq[i]) {
      mutations.push({
        position: i + 1,
        reference: refSeq[i],
        mutant: sampleSeq[i],
      });
    }
  }

  return mutations;
};