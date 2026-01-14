import { Schema, model, models, type InferSchemaType, type Types } from "mongoose";

const MetaSchema = new Schema(
  {
    key:   { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, default: null },
  },
  { timestamps: true } 
);

export type MetaDoc  = InferSchemaType<typeof MetaSchema>;
export type MetaLean = MetaDoc & {
  _id: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
};

export default models.Meta || model<MetaDoc>("Meta", MetaSchema);
