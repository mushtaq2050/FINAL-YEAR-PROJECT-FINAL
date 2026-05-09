import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import {
  detectMutationAPI,
  predictGeneAPI,
  annotateGenesAPI,
  getMyAnalyses,
  getAnalysisById,
} from "../controllers/genomeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/predict",
  protect,
  upload.fields([{ name: "genome", maxCount: 1 }]),
  predictGeneAPI
);

router.post("/annotate", protect, annotateGenesAPI);

router.post(
  "/mutation",
  protect,
  upload.fields([
    { name: "reference", maxCount: 1 },
    { name: "sample", maxCount: 1 },
  ]),
  detectMutationAPI
);

router.get("/my-analyses", protect, getMyAnalyses);
router.get("/analysis/:id", protect, getAnalysisById);

export default router;