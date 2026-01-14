import { Schema, model, models, type InferSchemaType } from "mongoose";

const GotySchema = new Schema(
  {
    year:    { type: Number, required: true, index: true },
    title:   { type: String, required: true },
    coverUrl: String,
    rank:    { type: Number, required: true, min: 1, max: 3, index: true }, 
  },
  { timestamps: true }
);

export type GotyDoc = InferSchemaType<typeof GotySchema>;
export default models.Goty || model<GotyDoc>("Goty", GotySchema);
