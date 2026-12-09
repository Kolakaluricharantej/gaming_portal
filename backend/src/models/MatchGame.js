import mongoose from "mongoose";

const matchGameSchema = new mongoose.Schema(
  {
    match: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      required: true,
    },

    gameNumber: {
      type: Number,
      default: 1,
    },

    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      default: null,
    },

    scoreOne: {
      type: Number,
      default: 0,
    },

    scoreTwo: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const MatchGame = mongoose.model("MatchGame", matchGameSchema);

export default MatchGame;