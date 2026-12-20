import mongoose from "mongoose";

const RevokedSessionSchema = new mongoose.Schema(
  {
    sessionIdHash: {
      type: String,
      required: true,
      unique: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

RevokedSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.models.RevokedSession ||
  mongoose.model("RevokedSession", RevokedSessionSchema);
