import { parseFasta } from "../utils/fastaParser.js";
import { detectMutations } from "../utils/mutation.js";
import { predictGenes } from "../utils/genePrediction.js";
import { translateDNA } from "../utils/translateDNA.js";
import { annotateProteinWithNCBI } from "../utils/ncbiBlast.js";
import { analyzeCodonUsage } from "../utils/codonUsage.js";
import { detectCpGIslands } from "../utils/cpgIsland.js";
import Analysis from "../models/Analysis.js";

export const detectMutationAPI = async (req, res) => {
  try {
    const refFile = req.files.reference?.[0];
    const sampleFile = req.files.sample?.[0];

    if (!refFile || !sampleFile) {
      return res.status(400).json({ message: "Both files are required" });
    }

    const refContent = refFile.buffer.toString();
    const sampleContent = sampleFile.buffer.toString();

    const refSeq = parseFasta(refContent);
    const sampleSeq = parseFasta(sampleContent);

    const mutations = detectMutations(refSeq, sampleSeq);

    const result = {
      analysisType: "mutation",
      totalMutations: mutations.length,
      mutations,
    };

    const analysis = await Analysis.create({
      user: req.user._id,
      analysisType: "mutation",
      title: "Mutation Detection Analysis",
      status: "Completed",
      result,
    });

    res.json({
      analysisId: analysis._id,
      ...result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const predictGeneAPI = async (req, res) => {
  try {
    const genomeFile = req.files.genome?.[0];

    if (!genomeFile) {
      return res.status(400).json({ message: "Genome file is required" });
    }

    const genomeContent = genomeFile.buffer.toString();
    const sequence = parseFasta(genomeContent);

    const genes = predictGenes(sequence, 300);
    const codonAnalysis = analyzeCodonUsage(sequence);
    const cpgIslands = detectCpGIslands(sequence);

    const result = {
      analysisType: "single",
      totalOrfs: genes.length,
      totalAnnotatedGenes: 0,

      orfs: genes.map((gene) => ({
        geneId: gene.geneId,
        start: gene.start,
        end: gene.end,
        length: gene.length,
        strand: gene.strand,
      })),

      annotations: genes.map((gene) => ({
        geneId: gene.geneId,
        function: "NCBI BLAST annotation in progress...",
        source: "-",
        confidence: "Pending",
        status: "pending",
      })),

      genesForAnnotation: genes.map((gene) => ({
        geneId: gene.geneId,
        sequence: gene.sequence,
      })),

      codonAnalysis: {
        totalCodons: codonAnalysis.totalCodons,
        codonUsage: codonAnalysis.codonUsage,
      },

      cpgAnalysis: {
        totalCpGIslands: cpgIslands.length,
        islands: cpgIslands,
      },
    };

    const analysis = await Analysis.create({
      user: req.user._id,
      analysisType: "single",
      title: "Single Genome Analysis",
      status: "Processing Annotation",
      result,
    });

    res.json({
      analysisId: analysis._id,
      ...result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const annotateGenesAPI = async (req, res) => {
  try {
    const { genesForAnnotation, analysisId } = req.body;

    if (!genesForAnnotation || !Array.isArray(genesForAnnotation)) {
      return res.status(400).json({ message: "Genes are required" });
    }

    if (!analysisId) {
      return res.status(400).json({ message: "Analysis ID is required" });
    }

    const analysis = await Analysis.findOne({
      _id: analysisId,
      user: req.user._id,
    });

    if (!analysis) {
      return res.status(404).json({ message: "Analysis not found" });
    }

    const alreadyCompleted = analysis.result?.annotations?.every(
      (item) => item.status === "completed"
    );

    if (alreadyCompleted) {
      return res.json({
        totalAnnotatedGenes: analysis.result.totalAnnotatedGenes,
        annotations: analysis.result.annotations,
      });
    }

    const annotations = [];

    for (let i = 0; i < genesForAnnotation.length; i++) {
      const gene = genesForAnnotation[i];
      const proteinSequence = translateDNA(gene.sequence);

      let annotation;

      if (i < 3) {
        annotation = await annotateProteinWithNCBI(proteinSequence);
      } else {
        annotation = {
          function: "NCBI BLAST skipped to avoid rate limit",
          source: "-",
          confidence: "Low",
        };
      }

      annotations.push({
        geneId: gene.geneId,
        function: annotation.function,
        source: annotation.source,
        confidence: annotation.confidence,
        status: "completed",
      });
    }

    analysis.result.annotations = annotations;
    analysis.result.totalAnnotatedGenes = annotations.length;
    analysis.status = "Completed";

    // IMPORTANT: required because result is Object/Mixed
    analysis.markModified("result");

    await analysis.save();

    res.json({
      totalAnnotatedGenes: annotations.length,
      annotations,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyAnalyses = async (req, res) => {
  try {
    const analyses = await Analysis.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json(analyses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAnalysisById = async (req, res) => {
  try {
    const analysis = await Analysis.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!analysis) {
      return res.status(404).json({ message: "Analysis not found" });
    }

    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};