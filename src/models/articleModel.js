import mongoose from "mongoose";

const articleSchema = new mongoose.Schema(
  {
    _id: {
      type: mongoose.Schema.Types.ObjectId,
      auto: true,
    },
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    content: {
      type: String,
      required: true,
    },
    images: [
      {
        type: String,
      },
    ],
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
    featuredImage: {
      type: String,
    },
    publishedType: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
    publishedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String],
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Article =
  mongoose.models.Article ||
  mongoose.model("Article", articleSchema, "articles");

export default Article;
