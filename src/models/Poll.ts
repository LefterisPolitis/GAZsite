import { Schema, model, models, type InferSchemaType, type Types } from "mongoose";

const OptionSchema = new Schema({
  text: String,
  votes: { type: Number, default: 0 },
});

const PollSchema = new Schema(
  {
    question: { type: String, required: true },
    options: { type: [OptionSchema], default: [] },
    isActive: { type: Boolean, default: true },
    expiresAt: Date,
    context: { type: String, default: "global", index: true },
  },
  { timestamps: true }
);

export type PollDoc = InferSchemaType<typeof PollSchema>;
export type PollLean = PollDoc & { _id: Types.ObjectId };

export default models.Poll || model<PollDoc>("Poll", PollSchema);
