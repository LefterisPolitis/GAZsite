import { Schema, model, models } from "mongoose";

const NowPlayingSchema = new Schema(
  {
    title: { type: String, required: true },
    platform: String,          // e.g., PC/PS5/Switch
    coverUrl: String,
    progress: { type: Number, default: 0 }, // 0..100
    miniReview: String,        // short impression
  },
  { timestamps: true }
);

export default models.NowPlaying || model("NowPlaying", NowPlayingSchema);