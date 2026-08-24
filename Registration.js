const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    studentName: { type: String, required: true, trim: true },
    studentEmail: { type: String, required: true, trim: true, lowercase: true },
    studentId: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

registrationSchema.index({ event: 1, studentEmail: 1 }, { unique: true });

module.exports = mongoose.model("Registration", registrationSchema);
