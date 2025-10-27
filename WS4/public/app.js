// ========================
// DOM (Document Object Model)
// ========================
// Get references to HTML elements used for search form and result display
const form = document.getElementById("searchForm");
const resultDiv = document.getElementById("result");

/*
========================
  RENDER
========================
*/
// For rendering results in different ways
const renderResults = (data) => {
  if (data.error) {
    resultDiv.innerHTML = `<p class="error">❌ ${data.error}</p>`; // For showing error message
    return;
  }

  // For handling empty results with the result is not available
  if (!data.items || data.items.length === 0) {
    resultDiv.innerHTML = `<p>No results found.</p>`;
    return;
  }

  // Different rendering for GitHub or DemoJSON
  const isGitHub = data.source === "github"; // Determine which type of data to displaying either GitHub repos or DummyJSON products
  
  // Generate HTML cards dynamically for each search result
  const cards = data.items 
    .map((item) =>
      isGitHub
     // Card layout for GitHub repositories
        ? `
        <div class="card">
          <h3><a href="${item.url}" target="_blank">${item.name}</a></h3>
          <p>${item.description}</p>
          <p><strong>⭐ Stars:</strong> ${item.stars}</p>
        </div>`
        // Card layout for DummyJSON products
        : `
        <div class="card">
          <img src="${item.thumbnail}" alt="${item.title}" />
          <h3>${item.title}</h3>
          <p><strong>Brand:</strong> ${item.brand}</p>
          <p><strong>Price:</strong> $${item.price}</p>
          <p><small>⭐ Rating: ${item.rating}</small></p>
        </div>`
    )
    .join(""); // For Combining all cards into one HTML string

  // Show more/less toggle
  const toggleBtn = data.total > data.items.length
    ? `<button id="toggleBtn" class="btn-secondary">${data.showAll ? "Show Less" : "Show All"}</button>`
    : "";
    
  // Render the final HTML for the results section
  resultDiv.innerHTML = `
    <h3>${isGitHub ? "🔍 GitHub Repositories" : "Products"} — Showing ${data.items.length} of ${data.total}</h3>
    <div class="card-grid">${cards}</div>
    <div class="center">${toggleBtn}</div>
  `;

  const toggleButton = document.getElementById("toggleBtn");// Add interactivity for the toggle button
  if (toggleButton) {
    toggleButton.addEventListener("click", () => {
      const params = new URLSearchParams(location.hash.slice(1));
      params.set("showAll", data.showAll ? "false" : "true");
      location.hash = params.toString();
    });
  }
};

/*
========================
  FETCH RESULTS
========================
*/
// This function runs automatically or when the hash changes.
// It reads parameters from the URL hash and fetches data from the backend API.
const runSearchIfNeeded = async () => {
  const params = new URLSearchParams(location.hash.slice(1));
  const q = params.get("q"); // Search query
  const src = params.get("src") || "demo"; // Data source ("github" or "demo")
  const limit = params.get("limit") || 3; // Result limit for first page
  const showAll = params.get("showAll") === "true";

  if (!q) return;   // Don’t run search if there’s no query

   // Display loading message while waiting for results
  resultDiv.innerHTML = `<p>Loading results for "<strong>${q}</strong>"...</p>`;

  try {
    // Fetch search results from backend API
    const res = await fetch(
      `/api/search?q=${encodeURIComponent(q)}&src=${src}&limit=${limit}&showAll=${showAll}`
    );

    // Parse the JSON response and pass to renderResults()
    const data = await res.json();
    renderResults(data);
  } catch (err) {
    // Handle network or parsing errors
    renderResults({ error: err.message });
  }
};

/*
========================
  HANDLE FORM SUBMIT
========================
*/  
//This place handle way to submt the form 
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Prevent page reload

  // Get values from form fields
  const q = document.getElementById("queryInput").value.trim();
  const src = form.querySelector("input[name='src']:checked").value;
  const limit = document.getElementById("limitSelect").value;

  if (!q) return;  // Don’t run if search query is empty

   // Build a new URL hash with parameters such as q, src, limit, showAll)
  const params = new URLSearchParams({ q, src, limit, showAll: false });
  location.hash = params.toString();
});

// React to hash changes
window.addEventListener("hashchange", runSearchIfNeeded);

// Initial load (run a search automatically when the page first loads)
runSearchIfNeeded();
