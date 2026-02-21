// MongoDB Atlas connection, schemas, and initial seed data.
const mongoose = require("mongoose");
const sampleData = require("./data/sample-data");

const categorySchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true, index: true },
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, default: "" }
  },
  { versionKey: false }
);

const authorSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true, index: true },
    name: { type: String, required: true },
    bio: { type: String, default: "" },
    avatar: { type: String, default: "" },
    email: { type: String, required: true },
    twitter: { type: String, default: "" }
  },
  { versionKey: false }
);

const articleSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true, index: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
    category_id: { type: Number, required: true, index: true },
    author_id: { type: Number, required: true, index: true },
    hero_image: { type: String, default: "" },
    published_at: { type: Date, required: true, index: true },
    views: { type: Number, default: 0 }
  },
  { versionKey: false }
);

const commentSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true, index: true },
    article_id: { type: Number, required: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    body: { type: String, required: true },
    created_at: { type: Date, required: true, index: true }
  },
  { versionKey: false }
);

const Category = mongoose.models.Category || mongoose.model("Category", categorySchema);
const Author = mongoose.models.Author || mongoose.model("Author", authorSchema);
const Article = mongoose.models.Article || mongoose.model("Article", articleSchema);
const Comment = mongoose.models.Comment || mongoose.model("Comment", commentSchema);

let initialized = false;

function toCategoryDocs() {
  return sampleData.categories.map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    description: item.description || ""
  }));
}

function toAuthorDocs() {
  return sampleData.authors.map((item) => ({
    id: item.id,
    name: item.name,
    bio: item.bio || "",
    avatar: item.avatar || "",
    email: item.email,
    twitter: item.twitter || ""
  }));
}

function toArticleDocs() {
  return sampleData.articles.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    excerpt: item.excerpt || "",
    content: item.content || "",
    category_id: item.category_id,
    author_id: item.author_id,
    hero_image: item.hero_image || "",
    published_at: new Date(item.published_at),
    views: item.views || 0
  }));
}

function toCommentDocs() {
  return sampleData.comments.map((item) => ({
    id: item.id,
    article_id: item.article_id,
    name: item.name,
    email: item.email,
    body: item.body,
    created_at: new Date(item.created_at)
  }));
}

async function seedIfEmpty() {
  const count = await Category.countDocuments();
  if (count > 0) {
    return;
  }

  await Category.insertMany(toCategoryDocs());
  await Author.insertMany(toAuthorDocs());
  await Article.insertMany(toArticleDocs());
  await Comment.insertMany(toCommentDocs());
}

async function connectDb() {
  if (initialized && mongoose.connection.readyState === 1) {
    return;
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is required for live deployment.");
  }

  const dbName = process.env.MONGODB_DB || "newsportal";
  await mongoose.connect(mongoUri, { dbName });
  await seedIfEmpty();
  initialized = true;
}

module.exports = {
  connectDb,
  models: {
    Category,
    Author,
    Article,
    Comment
  }
};
