import mongoose from "mongoose";

const tournamentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    game: {
      type: String,
      required: true,
    },

    mode: {
      type: String,
      required: true,
    },

    prize: {
      type: Number,
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    maxTeams: {
      type: Number,
      default: 16,
    },

    status: {
      type: String,
      default: "Upcoming",
    },

    rules: {
      type: String,
      default: "Follow fair play rules.",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Tournament = mongoose.model("Tournament", tournamentSchema);

export default Tournament;