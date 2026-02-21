// Client-side app for routing and rendering the news portal.
function resolveApiBase() {
  const runtimeBase = window.NEWS_PORTAL_CONFIG?.API_BASE_URL || "";
  if (runtimeBase.trim()) {
    return runtimeBase.trim().replace(/\/+$/, "");
  }

  if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    return "http://localhost:3000";
  }

  // Empty means same-origin API, useful when frontend and backend share one host.
  return "";
}

const API_BASE = resolveApiBase();

const state = {
  categories: [],
  authors: [],
  latest: [],
  trending: [],
  currentArticle: null,
  currentAuthor: null,
};

const sections = Array.from(document.querySelectorAll("[data-section]"));
const latestList = document.getElementById("latest-list");
const categoryList = document.getElementById("category-list");
const searchResults = document.getElementById("search-results");
const searchTitle = document.getElementById("search-title");
const searchMeta = document.getElementById("search-meta");
const topStory = document.getElementById("top-story");
const trendingTopics = document.getElementById("trending-topics");
const articleHero = document.getElementById("article-hero");
const articleTitle = document.getElementById("article-title");
const articleMeta = document.getElementById("article-meta");
const articleBody = document.getElementById("article-body");
const articleCategory = document.getElementById("article-category");
const articleAuthor = document.getElementById("article-author");
const commentList = document.getElementById("comment-list");
const commentForm = document.getElementById("comment-form");
const authorProfile = document.getElementById("author-profile");
const authorArticles = document.getElementById("author-articles");
const adminCategoryForm = document.getElementById("admin-category-form");
const adminAuthorForm = document.getElementById("admin-author-form");
const adminArticleForm = document.getElementById("admin-article-form");
const adminStatus = document.getElementById("admin-status");
const adminCategorySelect = document.getElementById("admin-category-select");
const adminAuthorSelect = document.getElementById("admin-author-select");

const navToggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("mobile-nav");

function closeMobileNav() {
  navToggle.setAttribute("aria-expanded", "false");
  mobileNav.classList.remove("is-open");
}

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  mobileNav.classList.toggle("is-open", !expanded);
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    closeMobileNav();
  }
});

const heroSearch = document.querySelector(".hero-search");
heroSearch.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = new FormData(heroSearch).get("q");
  if (query) {
    window.location.hash = `#/search?q=${encodeURIComponent(query)}`;
  }
});

function showSections(ids) {
  sections.forEach((section) => {
    section.classList.toggle("is-hidden", !ids.includes(section.dataset.section));
  });
}

async function apiGet(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }
  return response.json();
}

async function apiPost(path, payload) {
  const response = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

function formatDate(isoDate) {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function renderCard(article) {
  return `
    <article class="card">
      <div class="card-media" style="background-image: url('${article.hero_image}'); background-size: cover; background-position: center;"></div>
      <div class="card-body">
        <p class="meta">${article.category_name} · ${formatDate(article.published_at)}</p>
        <h3>${article.title}</h3>
        <p>${article.excerpt}</p>
        <div class="card-footer">
          <span>By ${article.author_name}</span>
          <a class="text-link" href="#/article/${article.id}">Read</a>
        </div>
      </div>
    </article>
  `;
}

function renderCategoryCard(category) {
  return `
    <article class="category-card">
      <h3>${category.name}</h3>
      <p>${category.description}</p>
      <a class="text-link" href="#/category/${category.slug}">Browse</a>
    </article>
  `;
}

function renderTopStory(article) {
  if (!article) {
    return;
  }
  topStory.innerHTML = `
    <div class="feature-media" style="background-image: url('${article.hero_image}'); background-size: cover; background-position: center;"></div>
    <div class="feature-body">
      <p class="meta">${article.category_name} · ${formatDate(article.published_at)}</p>
      <h3>${article.title}</h3>
      <p>${article.excerpt}</p>
      <a class="text-link" href="#/article/${article.id}">Read full story</a>
    </div>
  `;
}

function renderTrending(list) {
  trendingTopics.innerHTML = list
    .slice(0, 6)
    .map((article) => `<li class="chip"><a href="#/article/${article.id}">${article.title}</a></li>`)
    .join("");
}

function renderArticleDetail(article) {
  articleHero.style.backgroundImage = `url('${article.hero_image}')`;
  articleTitle.textContent = article.title;
  articleMeta.textContent = `${article.category_name} · ${formatDate(article.published_at)} · ${article.views} views`;
  articleBody.innerHTML = article.content
    .split("\n")
    .filter(Boolean)
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");
  articleCategory.textContent = article.category_name;
  articleCategory.setAttribute("href", `#/category/${article.category_slug}`);
  articleAuthor.textContent = article.author_name;
  articleAuthor.setAttribute("href", `#/author/${article.author_id}`);
}

function renderComments(comments) {
  if (!comments.length) {
    commentList.innerHTML = "<p class=\"meta\">No comments yet. Be the first to share your perspective.</p>";
    return;
  }
  commentList.innerHTML = comments
    .map(
      (comment) => `
      <div class="comment">
        <p class="meta">${comment.name} · ${formatDate(comment.created_at)}</p>
        <p>${comment.body}</p>
      </div>
    `
    )
    .join("");
}

function renderAuthor(author, articles) {
  authorProfile.innerHTML = `
    <div class="author-avatar" style="background-image: url('${author.avatar}'); background-size: cover; background-position: center;"></div>
    <div>
      <h2>${author.name}</h2>
      <p class="meta">${author.email}</p>
      <p>${author.bio}</p>
    </div>
  `;
  authorArticles.innerHTML = articles.map(renderCard).join("");
}

function setAdminStatus(message, isError = false) {
  if (!adminStatus) {
    return;
  }
  adminStatus.textContent = message;
  adminStatus.style.color = isError ? "#c7482c" : "";
}

function populateSelect(select, items, placeholder) {
  if (!select) {
    return;
  }
  select.innerHTML = "";
  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = placeholder;
  select.appendChild(defaultOption);
  items.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.name;
    select.appendChild(option);
  });
}

async function loadHome() {
  const [latest, trending, categories] = await Promise.all([
    apiGet("/api/articles?limit=6&sort=latest"),
    apiGet("/api/articles?limit=6&sort=popular"),
    apiGet("/api/categories"),
  ]);

  state.latest = latest.data;
  state.trending = trending.data;
  state.categories = categories.data;

  latestList.innerHTML = state.latest.map(renderCard).join("");
  categoryList.innerHTML = state.categories.map(renderCategoryCard).join("");
  renderTopStory(state.latest[0]);
  renderTrending(state.trending);
}

async function loadAdminData() {
  const [categories, authors] = await Promise.all([
    apiGet("/api/categories"),
    apiGet("/api/authors"),
  ]);
  state.categories = categories.data;
  state.authors = authors.data;
  populateSelect(adminCategorySelect, state.categories, "Select category");
  populateSelect(adminAuthorSelect, state.authors, "Select author");
}

async function loadLatest() {
  const latest = await apiGet("/api/articles?limit=12&sort=latest");
  latestList.innerHTML = latest.data.map(renderCard).join("");
}

async function loadCategories() {
  const categories = await apiGet("/api/categories");
  categoryList.innerHTML = categories.data.map(renderCategoryCard).join("");
}

async function loadSearch(query, categorySlug) {
  let path = "/api/articles?limit=12&sort=latest";
  if (query) {
    path += `&search=${encodeURIComponent(query)}`;
  }
  if (categorySlug) {
    path += `&category=${encodeURIComponent(categorySlug)}`;
  }
  const results = await apiGet(path);
  searchTitle.textContent = query
    ? `Search results for "${query}"`
    : `Category: ${categorySlug}`;
  searchMeta.textContent = `${results.data.length} stories`;
  searchResults.innerHTML = results.data.map(renderCard).join("");
}

async function loadArticle(id) {
  const article = await apiGet(`/api/articles/${id}`);
  state.currentArticle = article.data;
  renderArticleDetail(state.currentArticle);
  const comments = await apiGet(`/api/articles/${id}/comments`);
  renderComments(comments.data);
}

async function loadAuthor(id) {
  const author = await apiGet(`/api/authors/${id}`);
  state.currentAuthor = author.data;
  renderAuthor(state.currentAuthor.author, state.currentAuthor.articles);
}

function parseHash() {
  const hash = window.location.hash.replace("#/", "");
  if (!hash) {
    return { route: "home" };
  }
  const [path, queryString] = hash.split("?");
  const parts = path.split("/");
  const params = new URLSearchParams(queryString || "");
  return { parts, params };
}

async function router() {
  closeMobileNav();
  const { parts, params } = parseHash();
  if (!parts || parts.length === 0) {
    showSections(["home", "latest", "categories"]);
    await loadHome();
    return;
  }

  switch (parts[0]) {
    case "latest":
      showSections(["latest"]);
      await loadLatest();
      break;
    case "categories":
      showSections(["categories"]);
      await loadCategories();
      break;
    case "category":
      showSections(["search"]);
      await loadSearch(null, parts[1]);
      break;
    case "search":
      showSections(["search"]);
      await loadSearch(params.get("q"));
      break;
    case "article":
      showSections(["article"]);
      await loadArticle(parts[1]);
      break;
    case "author":
      showSections(["author"]);
      await loadAuthor(parts[1]);
      break;
    case "about":
      showSections(["about"]);
      break;
    case "contact":
      showSections(["contact"]);
      break;
    case "admin":
      showSections(["admin"]);
      await loadAdminData();
      break;
    default:
      showSections(["home", "latest", "categories"]);
      await loadHome();
      break;
  }
}

commentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!state.currentArticle) {
    return;
  }
  const payload = Object.fromEntries(new FormData(commentForm).entries());
  const response = await fetch(`${API_BASE}/api/articles/${state.currentArticle.id}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (response.ok) {
    commentForm.reset();
    const comments = await apiGet(`/api/articles/${state.currentArticle.id}/comments`);
    renderComments(comments.data);
  }
});

if (adminCategoryForm) {
  adminCategoryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(adminCategoryForm).entries());
    try {
      await apiPost("/api/categories", payload);
      adminCategoryForm.reset();
      await loadAdminData();
      setAdminStatus("Category added.");
    } catch (error) {
      setAdminStatus(error.message, true);
    }
  });
}

if (adminAuthorForm) {
  adminAuthorForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(adminAuthorForm).entries());
    try {
      await apiPost("/api/authors", payload);
      adminAuthorForm.reset();
      await loadAdminData();
      setAdminStatus("Author added.");
    } catch (error) {
      setAdminStatus(error.message, true);
    }
  });
}

if (adminArticleForm) {
  adminArticleForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(adminArticleForm).entries());
    if (payload.published_at) {
      payload.published_at = new Date(payload.published_at).toISOString();
    }
    try {
      const created = await apiPost("/api/articles", payload);
      adminArticleForm.reset();
      setAdminStatus("Article published.");
      if (created.data && created.data.id) {
        window.location.hash = `#/article/${created.data.id}`;
      }
    } catch (error) {
      setAdminStatus(error.message, true);
    }
  });
}

window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", async () => {
  try {
    await router();
  } catch (error) {
    console.error(error);
  }
});


