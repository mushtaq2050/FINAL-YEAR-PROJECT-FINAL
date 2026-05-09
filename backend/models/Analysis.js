import mongoose from "mongoose";

const analysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    analysisType: {
      type: String,
      enum: ["single", "mutation"],
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "Completed",
    },

    result: {
      type: Object,
      required: true,
    },
  },
  { timestamps: true }
);

const Analysis = mongoose.model("Analysis", analysisSchema);

export default Analysis;