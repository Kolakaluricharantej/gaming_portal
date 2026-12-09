import mongoose from "mongoose";

const matchSchema = new mongoose.Schema(
  {
    tournament: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tournament",
      required: true,
    },

    teamOne: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
    },

    teamTwo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
    },

    scoreOne: {
      type: Number,
      default: 0,
    },

    scoreTwo: {
      type: Number,
      default: 0,
    },

    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },

    round: {
      type: String,
      default: "Round 1",
    },

    status: {
      type: String,
      default: "Upcoming",
    },

    time: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Match = mongoose.model("Match", matchSchema);

export default Match;