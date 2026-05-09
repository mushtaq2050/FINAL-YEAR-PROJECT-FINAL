import axios from "axios";

const BLAST_URL = "https://blast.ncbi.nlm.nih.gov/Blast.cgi";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const cleanFunctionText = (rawText) => {
  if (!rawText) {
    return {
      function: "Function not available",
      source: "-",
      confidence: "Low",
    };
  }

  const text = rawText.replace(/\s+/g, " ").trim();

  const organismMatch = text.match(/\[([^\]]+)\]/);
  const source = organismMatch ? organismMatch[1] : "-";

  let functionText = text
    .replace(/^[A-Z0-9_.]+\s+/, "")
    .replace(/\[[^\]]+\]/g, "")
    .replace(/\s+\d+(\.\d+)?\s+[\deE.-]+\s+\d+%?$/i, "")
    .trim();

  if (!functionText) {
    functionText = "Function not available";
  }

  let confidence = "Medium";

  const lower = functionText.toLowerCase();

  if (
    lower.includes("hypothetical") ||
    lower.includes("uncharacterized") ||
    lower.includes("unknown") ||
    lower.includes("putative")
  ) {
    confidence = "Low";
  } else if (
    lower.includes("beta-galactosidase") ||
    lower.includes("galactosidase") ||
    lower.includes("enzyme") ||
    lower.includes("kinase") ||
    lower.includes("transporter") ||
    lower.includes("polymerase") ||
    lower.includes("protein") ||
    lower.includes("factor")
  ) {
    confidence = "Medium";
  }

  return {
    function: functionText,
    source,
    confidence,
  };
};

export const submitProteinBlastJob = async (proteinSequence) => {
  const params = new URLSearchParams();

  params.append("CMD", "Put");
  params.append("PROGRAM", "blastp");
  params.append("DATABASE", "nr");
  params.append("QUERY", proteinSequence);
  params.append("HITLIST_SIZE", "5");
  params.append("EXPECT", "10");
  params.append("TOOL", "GAP_Genome_Annotation_Portal");

  const response = await axios.post(BLAST_URL, params.toString(), {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    timeout: 60000,
  });

  const ridMatch = response.data.match(/RID\s*=\s*([A-Z0-9-]+)/);
  const rtoeMatch = response.data.match(/RTOE\s*=\s*(\d+)/);

  return {
    rid: ridMatch ? ridMatch[1] : null,
    rtoe: rtoeMatch ? Number(rtoeMatch[1]) : 15,
  };
};

export const getBlastResultText = async (rid, rtoe = 15) => {
  await wait(Math.max(rtoe, 15) * 1000);

  for (let attempt = 0; attempt < 30; attempt++) {
    const statusResponse = await axios.get(BLAST_URL, {
      params: {
        CMD: "Get",
        RID: rid,
        FORMAT_OBJECT: "SearchInfo",
      },
      timeout: 60000,
    });

    const statusText = statusResponse.data;

    if (statusText.includes("Status=WAITING")) {
      await wait(15000);
      continue;
    }

    if (
      statusText.includes("Status=FAILED") ||
      statusText.includes("Status=UNKNOWN")
    ) {
      return null;
    }

    if (statusText.includes("Status=READY")) {
      const resultResponse = await axios.get(BLAST_URL, {
        params: {
          CMD: "Get",
          RID: rid,
          FORMAT_TYPE: "Text",
        },
        timeout: 60000,
      });

      return resultResponse.data;
    }

    await wait(15000);
  }

  return null;
};

export const extractProteinFunctionFromText = (blastText) => {
  if (!blastText) {
    return {
      function:
        "NCBI BLAST is still processing or temporarily unavailable. Please try again after some time.",
      source: "-",
      confidence: "Low",
    };
  }

  const lines = blastText.split("\n");

  const sequencesIndex = lines.findIndex((line) =>
    line.trim().startsWith("Sequences producing significant alignments")
  );

  if (sequencesIndex === -1) {
    return {
      function: "No significant NCBI BLAST match found",
      source: "-",
      confidence: "Low",
    };
  }

  let fallbackHit = null;

  for (let i = sequencesIndex + 1; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) continue;
    if (line.startsWith(">")) break;

    const cleaned = line.replace(/\s+/g, " ").trim();

    if (cleaned.length <= 5) continue;

    const cleanedLower = cleaned.toLowerCase();

    if (!fallbackHit) {
      fallbackHit = cleaned;
    }

    if (
      !cleanedLower.includes("hypothetical") &&
      !cleanedLower.includes("uncharacterized") &&
      !cleanedLower.includes("unknown")
    ) {
      return cleanFunctionText(cleaned);
    }
  }

  if (fallbackHit) {
    return cleanFunctionText(fallbackHit);
  }

  return {
    function: "Function not available from NCBI BLAST hit",
    source: "-",
    confidence: "Low",
  };
};

export const annotateProteinWithNCBI = async (proteinSequence) => {
  if (!proteinSequence || proteinSequence.length < 30) {
    return {
      function: "Protein sequence too short for reliable NCBI BLAST annotation",
      source: "-",
      confidence: "Low",
    };
  }

  try {
    const { rid, rtoe } = await submitProteinBlastJob(proteinSequence);

    if (!rid) {
      return {
        function: "NCBI BLAST submission failed",
        source: "-",
        confidence: "Low",
      };
    }

    const blastText = await getBlastResultText(rid, rtoe);

    if (!blastText) {
      return {
        function:
          "NCBI BLAST is still processing or temporarily unavailable. Please try again after some time.",
        source: "-",
        confidence: "Low",
      };
    }

    return extractProteinFunctionFromText(blastText);
  } catch (error) {
    return {
      function: "NCBI BLAST request failed",
      source: "-",
      confidence: "Low",
    };
  }
};