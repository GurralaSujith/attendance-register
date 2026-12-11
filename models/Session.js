const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
    },
    sessionDate: {
      type: Date,
      required: true,
    },
    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

const Session = mongoose.model("Session", sessionSchema);

module.exports = Session;
