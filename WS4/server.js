// =========================
// MODULE IMPORTS
// =========================
const path = require("path"); // Node.js core module for working with file and directory paths
const express = require("express"); // Express framework for building web servers
const axios = require("axios"); // Axios library for making HTTP requests to external APIs

const app = express(); // Create an Express app instance
const PORT = process.env.PORT || 3000; // For using environment port or default to 3000

// =========================
// MIDDLEWARE
// =========================

// Middleware to parse JSON and form data
app.use(express.urlencoded({ extended: true })); // For parsing URL-encoded data (from HTML forms)
app.use(express.json()); // For parsing  incoming JSON request bodies
app.use(express.static(path.join(__dirname, "public"))); // Serves static files (HTML, CSS, JS, images) from the "public" directory

// =========================
// ROUTES
// =========================

// Basic API router
const router = express.Router();

// /api/time — returns current server time
router.get("/time", (req, res) => {
  res.json({ now: new Date().toISOString() }); // Returns the current server time in ISO format
});

// Example greeting route
router.get("/hello/:name", (req, res) => { // Example route that greets the user by name
  res.send("Hello " + req.params.name);
});


// =========================
  // GET /api/search
// =========================

// /api/search — supports both GitHub and DummyJSON search  based on query parameters
router.get("/search", async (req, res) => {
  const q = (req.query.q || "phone").trim(); // search keyword
  const src = (req.query.src || "demo").toLowerCase(); // for "github" or "demo"
  const limit = parseInt(req.query.limit) || 3; // number of items to return in the first page
  const showAll = req.query.showAll === "true"; // whether method to return all results

  try {
    // =========================
    // GitHub Repository Search
    // =========================
    if (src === "github") {
      // Call GitHub's repository search API
      const { data } = await axios.get("https://api.github.com/search/repositories", {
        params: { q, per_page: showAll ? 50 : limit },
        headers: { Accept: "application/vnd.github+json" },
        timeout: 6000, // 6-second timeout
      });

      // Extract and clean up repository data
      const items = (data.items || []).slice(0, showAll ? 50 : limit).map((r) => ({
        name: r.full_name,
        stars: r.stargazers_count,
        url: r.html_url,
        description: r.description || "No description provided.",
      }));

      // Respond with formatted GitHub data
      return res.json({
        source: "github",
        total: data.total_count,
        items,
        limit,
        showAll,
      });
    }

    // =========================
    // DummyJSON Product Search
    // =========================
     // If no source is specified or "demo", then it chosen, query DummyJSON’s product API
    const { data } = await axios.get("https://dummyjson.com/products/search", { // DemoJSON Product Search (default)
      params: { q },
      timeout: 6000, // 6-second timeout
    });
    
    // Extract product data and apply limit if needed
    const products = data.products || [];
    const items = showAll ? products : products.slice(0, limit);

    // Respond with formatted DummyJSON product data
    return res.json({
      source: "demo",
      total: data.total,
      items: items.map((p) => ({
        title: p.title,
        price: p.price,
        brand: p.brand,
        rating: p.rating,
        thumbnail: p.thumbnail,
      })),
      limit,
      showAll,
    });
  } catch (e) {
    // Handle API errors (network or rate-limit issues)
    const status = e.response?.status || 502; // fallback to Bad Gateway indicates a server-side problem
    const msg = e.response?.data?.message || e.message || "Upstream error";
    return res.status(status).json({
      error: msg,
      tip: "Try the Demo source if GitHub is rate limited.",
    });
  }
});

app.use("/api", router); // /api is using as prefix for all API routes

// =========================
// FRONTEND
// =========================
// Serve the main HTML file for the frontend (public/index.html)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html")); // This is servering as main page
});

// =========================
// SERVER START
// =========================
// Start the Express server and log the running URL
app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
);
