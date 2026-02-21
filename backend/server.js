// Express REST API for Northwind News with MongoDB Atlas.
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const { connectDb, models } = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;
const SHOULD_SERVE_FRONTEND = process.env.SERVE_FRONTEND !== "false";

function parseAllowedOrigins() {
  const raw = process.env.CORS_ORIGINS || "";
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildCorsOptions() {
  const allowList = parseAllowedOrigins();
  if (allowList.length === 0) {
    return { origin: true };
  }

  return {
    origin(origin, callback) {
      if (!origin || allowList.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Origin not allowed by CORS"));
    }
  };
}

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeNumber(value, fallback = 0) {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
}

async function getNextId(Model) {
  const last = await Model.findOne().sort({ id: -1 }).select({ id: 1, _id: 0 }).lean();
  return last ? last.id + 1 : 1;
}

function mapDates(record) {
  if (!record) {
    return record;
  }
  const cloned = { ...record };
  delete cloned._id;
  delete cloned.__v;
  if (cloned.published_at instanceof Date) {
    cloned.published_at = cloned.published_at.toISOString();
  }
  if (cloned.created_at instanceof Date) {
    cloned.created_at = cloned.created_at.toISOString();
  }
  return cloned;
}

async function hydrateArticles(articles) {
  if (!articles.length) {
    return [];
  }

  const categoryIds = [...new Set(articles.map((item) => item.category_id))];
  const authorIds = [...new Set(articles.map((item) => item.author_id))];

  const [categories, authors] = await Promise.all([
    models.Category.find({ id: { $in: categoryIds } }).lean(),
    models.Author.find({ id: { $in: authorIds } }).lean()
  ]);

  const categoryMap = new Map(categories.map((item) => [item.id, item]));
  const authorMap = new Map(authors.map((item) => [item.id, item]));

  return articles.map((article) => {
    const category = categoryMap.get(article.category_id);
    const author = authorMap.get(article.author_id);
    return {
      ...mapDates(article),
      category_name: category ? category.name : "",
      category_slug: category ? category.slug : "",
      author_name: author ? author.name : "",
      author_avatar: author ? author.avatar : ""
    };
  });
}

async function buildArticleFilter(query) {
  const filter = {};
  const search = (query.search || "").trim();
  const category = (query.category || "").trim();
  const author = (query.author || "").trim();

  if (search) {
    const pattern = new RegExp(escapeRegExp(search), "i");
    filter.$or = [{ title: pattern }, { excerpt: pattern }, { content: pattern }];
  }

  if (category) {
    let categoryId = normalizeNumber(category, NaN);
    if (Number.isNaN(categoryId)) {
      const categoryRecord = await models.Category.findOne({ slug: category }).lean();
      if (!categoryRecord) {
        return { impossible: true };
      }
      categoryId = categoryRecord.id;
    }
    filter.category_id = categoryId;
  }

  if (author) {
    const authorId = normalizeNumber(author, NaN);
    if (Number.isNaN(authorId)) {
      return { impossible: true };
    }
    filter.author_id = authorId;
  }

  return { filter, impossible: false };
}

app.use(cors(buildCorsOptions()));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

if (SHOULD_SERVE_FRONTEND) {
  app.use(express.static(path.join(__dirname, "..", "frontend")));
}

app.get("/api/health", async (req, res, next) => {
  try {
    await connectDb();
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  } catch (error) {
    next(error);
  }
});

app.get("/api/categories", async (req, res, next) => {
  try {
    await connectDb();
    const categories = await models.Category.find().sort({ name: 1 }).lean();
    res.json({ data: categories.map((item) => mapDates(item)) });
  } catch (error) {
    next(error);
  }
});

app.post("/api/categories", async (req, res, next) => {
  try {
    await connectDb();
    const name = (req.body.name || "").trim();
    const description = (req.body.description || "").trim();
    const slug = slugify(req.body.slug || name);

    if (!name) {
      return res.status(400).json({ error: "Category name is required" });
    }
    if (!slug) {
      return res.status(400).json({ error: "Unable to generate slug" });
    }

    const id = await getNextId(models.Category);
    const created = await models.Category.create({ id, name, slug, description });
    res.status(201).json({ data: mapDates(created.toObject()) });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(400).json({ error: "Category slug already exists" });
    }
    next(error);
  }
});

app.get("/api/authors", async (req, res, next) => {
  try {
    await connectDb();
    const authors = await models.Author.find().sort({ name: 1 }).lean();
    res.json({ data: authors.map((item) => mapDates(item)) });
  } catch (error) {
    next(error);
  }
});

app.post("/api/authors", async (req, res, next) => {
  try {
    await connectDb();
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim();
    const bio = (req.body.bio || "").trim();
    const avatar = (req.body.avatar || "").trim();
    const twitter = (req.body.twitter || "").trim();

    if (!name || !email) {
      return res.status(400).json({ error: "Author name and email are required" });
    }

    const id = await getNextId(models.Author);
    const created = await models.Author.create({ id, name, email, bio, avatar, twitter });
    res.status(201).json({ data: mapDates(created.toObject()) });
  } catch (error) {
    next(error);
  }
});

app.get("/api/authors/:id", async (req, res, next) => {
  try {
    await connectDb();
    const authorId = normalizeNumber(req.params.id, NaN);
    if (Number.isNaN(authorId)) {
      return res.status(404).json({ error: "Author not found" });
    }

    const author = await models.Author.findOne({ id: authorId }).lean();
    if (!author) {
      return res.status(404).json({ error: "Author not found" });
    }

    const articles = await models.Article.find({ author_id: authorId })
      .sort({ published_at: -1 })
      .lean();

    const hydrated = await hydrateArticles(articles);
    res.json({ data: { author: mapDates(author), articles: hydrated } });
  } catch (error) {
    next(error);
  }
});

app.get("/api/articles", async (req, res, next) => {
  try {
    await connectDb();
    const limit = Math.min(Math.max(normalizeNumber(req.query.limit, 10), 1), 50);
    const offset = Math.max(normalizeNumber(req.query.offset, 0), 0);
    const sort = req.query.sort === "popular" ? { views: -1, published_at: -1 } : { published_at: -1 };
    const { filter, impossible } = await buildArticleFilter(req.query);

    if (impossible) {
      return res.json({ data: [] });
    }

    const articles = await models.Article.find(filter).sort(sort).skip(offset).limit(limit).lean();
    const hydrated = await hydrateArticles(articles);
    res.json({ data: hydrated });
  } catch (error) {
    next(error);
  }
});

app.post("/api/articles", async (req, res, next) => {
  try {
    await connectDb();
    const title = (req.body.title || "").trim();
    const excerpt = (req.body.excerpt || "").trim();
    const content = (req.body.content || "").trim();
    const categoryId = normalizeNumber(req.body.category_id, NaN);
    const authorId = normalizeNumber(req.body.author_id, NaN);
    const heroImage = (req.body.hero_image || "").trim();
    const publishedAtRaw = req.body.published_at ? new Date(req.body.published_at) : new Date();
    const slug = slugify(req.body.slug || title);
    const views = Math.max(normalizeNumber(req.body.views, 0), 0);

    if (!title || !excerpt || !content) {
      return res.status(400).json({ error: "Title, excerpt, and content are required" });
    }
    if (!slug) {
      return res.status(400).json({ error: "Unable to generate slug" });
    }
    if (Number.isNaN(categoryId) || Number.isNaN(authorId)) {
      return res.status(400).json({ error: "Category and author are required" });
    }
    if (Number.isNaN(publishedAtRaw.getTime())) {
      return res.status(400).json({ error: "Invalid published_at value" });
    }

    const [category, author] = await Promise.all([
      models.Category.findOne({ id: categoryId }).lean(),
      models.Author.findOne({ id: authorId }).lean()
    ]);

    if (!category || !author) {
      return res.status(400).json({ error: "Invalid category or author" });
    }

    const id = await getNextId(models.Article);
    const created = await models.Article.create({
      id,
      title,
      slug,
      excerpt,
      content,
      category_id: categoryId,
      author_id: authorId,
      hero_image: heroImage,
      published_at: publishedAtRaw,
      views
    });

    const hydrated = await hydrateArticles([created.toObject()]);
    res.status(201).json({ data: hydrated[0] });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(400).json({ error: "Article slug already exists" });
    }
    next(error);
  }
});

app.get("/api/articles/:id", async (req, res, next) => {
  try {
    await connectDb();
    const articleId = normalizeNumber(req.params.id, NaN);
    if (Number.isNaN(articleId)) {
      return res.status(404).json({ error: "Article not found" });
    }

    const article = await models.Article.findOne({ id: articleId }).lean();
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    await models.Article.updateOne({ id: articleId }, { $inc: { views: 1 } });
    article.views = (article.views || 0) + 1;

    const hydrated = await hydrateArticles([article]);
    res.json({ data: hydrated[0] });
  } catch (error) {
    next(error);
  }
});

app.get("/api/articles/:id/comments", async (req, res, next) => {
  try {
    await connectDb();
    const articleId = normalizeNumber(req.params.id, NaN);
    if (Number.isNaN(articleId)) {
      return res.json({ data: [] });
    }

    const comments = await models.Comment.find({ article_id: articleId }).sort({ created_at: -1 }).lean();
    res.json({ data: comments.map((item) => mapDates(item)) });
  } catch (error) {
    next(error);
  }
});

app.post("/api/articles/:id/comments", async (req, res, next) => {
  try {
    await connectDb();
    const articleId = normalizeNumber(req.params.id, NaN);
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim();
    const body = (req.body.body || "").trim();

    if (Number.isNaN(articleId)) {
      return res.status(400).json({ error: "Invalid article id" });
    }
    if (!name || !email || !body) {
      return res.status(400).json({ error: "Name, email, and body are required" });
    }

    const article = await models.Article.findOne({ id: articleId }).lean();
    if (!article) {
      return res.status(404).json({ error: "Article not found" });
    }

    const id = await getNextId(models.Comment);
    const createdAt = new Date();
    const created = await models.Comment.create({
      id,
      article_id: articleId,
      name,
      email,
      body,
      created_at: createdAt
    });

    res.status(201).json({ data: mapDates(created.toObject()) });
  } catch (error) {
    next(error);
  }
});

app.get("/api/search", async (req, res, next) => {
  try {
    if (!req.query.q) {
      return res.status(400).json({ error: "Query parameter q is required" });
    }
    await connectDb();
    const limit = Math.min(Math.max(normalizeNumber(req.query.limit, 10), 1), 50);
    const offset = Math.max(normalizeNumber(req.query.offset, 0), 0);
    const { filter, impossible } = await buildArticleFilter({
      search: req.query.q,
      category: req.query.category,
      author: req.query.author
    });

    if (impossible) {
      return res.json({ data: [] });
    }

    const articles = await models.Article.find(filter)
      .sort({ published_at: -1 })
      .skip(offset)
      .limit(limit)
      .lean();
    const hydrated = await hydrateArticles(articles);
    return res.json({ data: hydrated });
  } catch (error) {
    next(error);
  }
});

if (SHOULD_SERVE_FRONTEND) {
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api")) {
      return next();
    }
    return res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
  });
}

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((error, req, res, next) => {
  if (error && error.message === "Origin not allowed by CORS") {
    return res.status(403).json({ error: "CORS blocked this origin" });
  }
  const message = process.env.NODE_ENV === "production" ? "Internal server error" : error.message;
  return res.status(500).json({ error: message });
});

if (require.main === module) {
  connectDb()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Failed to start server:", error.message);
      process.exit(1);
    });
}

module.exports = app;
