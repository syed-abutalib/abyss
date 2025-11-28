import { Schema, model } from "mongoose";
import slugify from "slugify";

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },

    image: {
      type: String, // will store the image URL or file path
      required: true,
    },
    imageId: {
      type: String, // to store the public ID from cloud storage
    },
    localPath: { type: String },
  },
  { timestamps: true }
);

// Auto-generate slug before save
categorySchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true });
  }
  next();
});

export const Category = model("Category", categorySchema);
