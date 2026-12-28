import mongoose from "mongoose";


const internProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    internId: {
      type: String,
      sparse: true,
      unique: true,
    //   default: null,
    },
    department: {
      type: String,
      trim: true,
    },
    skillLevel: {
      type: String,
      required: true,
      enum: ["Rookie", "Intermediate", "Expert"],
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    cvUrl: {
      type: String,
      default: null,
    },
    status: {
      type: String,
      enum: [
        "Registered",
        "Onboarding",
        "Contract Pending",
        "Under Review",
        "Needs Correction",
        "Active",
      ],
      default: "Registered",
    },
  },
  { timestamps: true },
);

const InterProfile = mongoose.model("InternProfile", internProfileSchema);

export default InterProfile;