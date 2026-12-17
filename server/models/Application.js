const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    appliedDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["Applied", "Interview Scheduled", "Interviewed", "Offer", "Rejected"],
      default: "Applied",
    },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
