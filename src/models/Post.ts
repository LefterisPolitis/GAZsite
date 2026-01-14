import { Schema, model, models } from "mongoose";

const normalizeCategory = (v: string) => {
  const s = (v || "").toLowerCase();
  if (["essay", "essays", "gnwmi", "γνωμη", "γνώμη"].includes(s)) return "gnwmi";
  if (s === "backlog") return "Backlog";
  if (s === "2025") return "2025";
  return v;
};

const PostSchema = new Schema(
  {
    title:     { type: String, required: true },
    subtitle:  { type: String },                  
    slug:      { type: String, required: true, unique: true },
    excerpt:   String,
    coverUrl:  String,
    category:  {
      type: String,
      enum: ["Backlog", "2025", "gnwmi"],
      required: true,
      set: normalizeCategory
    },

    content:   String,                            
    rating:    Number,                           
    award:     {                                 
      type: String,
      enum: ["gold", "silver", "bronze", "none", "dnf"],
      default: "none"
    },
    verdictNote: String,                          
    tags:      [String],
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default models.Post || model("Post", PostSchema);
