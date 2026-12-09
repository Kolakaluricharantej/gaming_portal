import Dispute from "../models/Dispute.js";

export async function createDispute(req, res) {
  try {
    const { tournament, message } = req.body;

    const dispute = await Dispute.create({
      user: req.user._id,
      tournament,
      message,
    });

    res.status(201).json(dispute);
  } catch (error) {
    res.status(500).json({
      message: "Dispute creation failed",
    });
  }
}

export async function getAllDisputes(req, res) {
  try {
    const disputes = await Dispute.find()
      .populate("user", "name email")
      .populate("tournament", "name");

    res.json(disputes);
  } catch (error) {
    res.status(500).json({
      message: "Disputes loading failed",
    });
  }
}

export async function updateDisputeStatus(req, res) {
  try {
    const allowedStatuses = ["Open", "Under Review", "Resolved", "Rejected"];
    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid dispute status" });
    }
    const dispute = await Dispute.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        new: true,
      }
    );

    if (!dispute) return res.status(404).json({ message: "Dispute not found" });

    res.json(dispute);
  } catch (error) {
    res.status(500).json({
      message: "Dispute update failed",
    });
  }
}
