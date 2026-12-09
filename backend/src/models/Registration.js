import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    tournament: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tournament",
      required: true,
    },

    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    },

    status: {
      type: String,
      default: "Registered",
    },
  },
  {
    timestamps: true,
  }
);

registrationSchema.index({ tournament: 1, team: 1 }, { unique: true });

const Registration = mongoose.model(
  "Registration",
  registrationSchema
);

export default Registration;
