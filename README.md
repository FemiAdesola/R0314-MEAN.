# Node.js Simple Web Server with Routes

> This workshop demonstrates a **simple Node.js web server** that responds with different content depending on the URL (route). It uses the built-in `http` module and serves HTML content such as tables, links, and headings.
<details>
<summary>👉Click to expand and see the details</summary>

---

## 📁 Project Structure

```
Root/
│
├──  WS0/
│    ├── helloworld.js      # Simple Node.js script for console output "Hello World"
│    ├── helloroutes.js     # Node.js server with multiple routes (homepage, about, contact, helloworld)
│    └── server.js          # Node.js server with single route 
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

1. **Clone the repository** or download the folder.

```bash
git clone https://github.com/YOUR_USERNAME/R0314-MEAN.git
cd WS0
```

2. **Run the server** using Node.js:

```bash
node helloroutes.js
    or 
node hellworld.js
    or 
node server.js
```

3. **Open a browser** and visit the following URLs:

* [http://localhost:8081/helloworld](http://localhost:8081/helloworld)
  Shows **Hello world in HTML**

* [http://localhost:8081/homepage](http://localhost:8081/homepage)
  Displays the **Homepage** with links to other routes

* [http://localhost:8081/about](http://localhost:8081/about)
  Shows an **HTML table** with sample names and addresses

* [http://localhost:8081/contact](http://localhost:8081/contact)
  Displays **Contact information** with links

* Any other URL → **404 - Page Not Found**

---

## 💡 Features

* Serves **different HTML content** based on URL routes.
* Includes a **table** and **links** for navigation.
* Handles **404 errors** for unknown routes.
* Simple **Node.js HTTP server** with no external dependencies.

---

## 📝 Example Routes in server.js

```javascript
if (url === '/homepage') { ... }         // Homepage
else if (url === '/helloworld') { ... }  // Hello World
else if (url === '/about') { ... }       // About page with table
else if (url === '/contact') { ... }     // Contact page
else { ... }                             // 404 page
```

---

## ⚡ How it Works

1. The server listens on **port 8081**.
2. Based on `request.url`, the server sends HTML content with `response.end()`.
3. Unknown routes return a **404 response**.

---

## 🛠 Requirements

* Node.js (v12+ recommended)

---

## 📌 Notes

* All routes are currently hardcoded in `helloroutes.js and server.js`.
* HTML is embedded directly in `response.end()` using template literals.

---
</details>

<br>
<br>

# WS2 File Server Project

> This workshop demonstrates basic **Node.js file system operations** and a simple **HTTP server** that serves HTML, CSS, and JSON files. 
<details>
<summary>👉Click to expand and see the details</summary>

## File Structure

```
WS2-FileServer/
├── css/
│   └── style.css
├── html/
│   ├── about.html
│   └── index.html
├── json/
│   └── users.json
├── example.txt
├── fileManager.js
├── programA.js   # Asynchronous file reading
├── programB.js   # Synchronous file reading
├── server.js     # HTTP server
└── README.md
```
## Features

### 1. File Operations (`fileManager.js`)
- **Write** to a log file (`fs.writeFile`).
- **Append** new entries (`fs.appendFile`).
- **Read** log file (`fs.readFile`).
- **Delete** log file (`fs.unlink`).

### 2. Asynchronous vs Synchronous I/O
- `programA.js` → Uses **async I/O** (non-blocking, server can do other tasks).
- `programB.js` → Uses **sync I/O** (blocking, waits until file read finishes).

### 3. HTTP Server (`server.js`)
- Serves:
  - `/` → `html/index.html`
  - `/about` → `html/about.html`
  - `/api/users` → `json/users.json`
  - `/css/style.css` → CSS styles
- Handles **404 Not Found** errors.

### 4. Frontend Files
- `index.html` → Home page (blue background).
- `about.html` → About page (light pink background).
- `style.css` → Shared stylesheet with **page-specific backgrounds**.

```css
body {
  font-family: sans-serif;
}

body.home {
  background-color: #f0f8ff; /* light blue */
}

body.about {
  background-color: #fff0f5; /* light pink */
}
```

---

## ▶️ Running the task

1. Run the HTTP server:
   ```bash
   node server.js
   ```
2. Open in browser:
   - [http://localhost:8081/](http://localhost:8081/) → Home
   - [http://localhost:8081/about](http://localhost:8081/about) → About
   - [http://localhost:8081/api/users](http://localhost:8081/api/users) → JSON API

---

## 📝 Example Users JSON (`json/users.json`)

```json
[
  { "id": 1, "name": "Flynn Coleman", "company": "KIDGREASE" },
  { "id": 2, "name": "Kenya Ashley", "company": "VIASIA" },
  { "id": 3, "name": "Cross Hooper", "company": "ISOPOP" }
]
```

---

## Learning Outcomes

- Understand file system operations in Node.js.
- Compare **asynchronous** vs **synchronous** file access.
- Build a minimal HTTP server.
- Serve **static files** (HTML, CSS, JSON).
- Use CSS classes for **page-specific styling**.

---

This project is from **Workshop 2** — building a basic file server with Node.js.

</details>

<br>
<br>

# WS-3: Hands-on Exercises
## 🎬 OMDb Movie Browser

> A simple **Node.js + Express** web app that browse and search movies from the [OMDb API](https://www.omdbapi.com/).  
The app uses **Bootstrap (via jsDelivr CDN)** for styling — all in a single `movies.js` file.  

## **View the live of movie result website link [here](https://ws-fullstack.onrender.com/)**

<details>
<summary>👉Click to expand and see the details</summary>

---

## Features
- Fetches movie data from [OMDb](https://www.omdbapi.com/)  
- Displays results in a clean Bootstrap-styled table  
- Includes a search box to look up any movie title  
- Default view shows *Star Wars* movies  
- All logic (server + HTML rendering) is in **one file** (`movies.js`)  

---

## Requirements
- **Node.js** (v14 or higher recommended)
- **NPM**

---

## Installation

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/FemiAdesola/WS-FullStack.git
   cd WS-FullStack/WS3
   ```

2. **Install dependencies**
   ```bash
   npm install express axios
   ```

3. **Get a free OMDb API key**
   - Visit [https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)
   - Choose the **Free** plan  
   - Enter your email and confirm  
   - Copy your **API key**

4. **Open `sermoviesver.js`** and replace:
   ```js
   const API_KEY = "xxxxxxxxx";
   ```
   with your own API key.

---

## Run the Server
```bash
node movies.js
```

Then open your browser and go to:  
👉 **[http://localhost:4000](http://localhost:4000)**

---

## Usage
- The page will load movies for **“Star Wars”** by default.

![FrontPage](/WS3/img/FrontPage.png)

- To search for something else:
  1. Type a title like **Batman** in the search bar.  
  2. Press **Enter** or click **Search**.  
  3. The page will reload with new results.

![Batmane](/WS3/img/Batman.png)

---

## How It Works
- Express serves `/` route.  
- Server requests movie data from OMDb using Axios.  
- The HTML page (with Bootstrap) is dynamically generated and sent to the browser.  
- Users can search via query parameter `?s=movie_name`.

---

## Built With
- [Express](https://expressjs.com/) – Web framework for Node.js  
- [Axios](https://axios-http.com/) – For HTTP requests  
- [Bootstrap 5](https://getbootstrap.com/) via [jsDelivr CDN](https://www.jsdelivr.com/)

---
</details>

<br>
<br>

# FullStack Workshop 3 — Node.js File System & HTTP Basics

> This workshop demonstrates how to work with files, folders, JSON, and simple HTTP servers in Node.js.  
It is all about learn **synchronous vs asynchronous I/O**, **basic web routing**, and **processing JSON data** locally and from APIs.  

<details>
<summary>👉Click to expand and see the details</summary>

+ Each example helps illustrate how Node.js handles file operations,
asynchronous behavior, and lightweight web serving.

## Run Scripts
+  Use Node.js to run each file:
```bash
  node a1-read-sync.js
  node a1-read-async.js
  node a2-two-files-ordered.mjs
  node a3-combine-prepend-append.mjs
  node a4-folder-file.js
  node b1-routes.js
  node c1-json-process.js
  node d2-axios.js
```
## Summary
- It shows practice on :
  * Reading and writing files with both sync and async methods
  * Creating and modifying directories and files dynamically
  * Building small HTTP servers and routes
  * Working with local and remote JSON data

</details>

<br>
<br>

# WS3-client and WS3-API (Part B – Express API with CORS, React (Vite + Axios), and Deploy)

>  **View the live result website link for WS3-client [here](https://ws3-client.onrender.com)** \
> **View the live result website link for WS3-api [here](https://ws3-api.onrender.com)** 

> This workshop demonstrates a full-stack setup using:  

<details>
<summary>👉Click to expand and see the details</summary>



- **Express** — Fast backend for APIs  
- **CORS** — Allows browser clients to call the API  
- **React + Vite** — Front-end client using Axios for HTTP requests  
- **Render** — Easy hosting for both API and client  

---

## Workshop Overview

There are two parts:

1. **Backend (API)** – Node.js + Express server with CORS enabled.  
2. **Frontend (Client)** – React app created with Vite that fetches and posts data using Axios.  

![ws3-client](/img/ws3-client.png)

---

## Build the Express API

### Setup Steps
- Create a project folder and initialize npm.  
- Install required packages: `express` and `cors`.  
- Create a server file and define API routes.  
- Add a start script in `package.json` to run the server.  

### Testing the API
Once the API is running, open your browser and test the following endpoints:

- [https://ws3-api.onrender.com/api/hello](https://ws3-api.onrender.com/api/hello) → Should return a simple message. 

![ws3-api](/img/ws3-api.png) 
- [https://ws3-api.onrender.com/api/todos](https://ws3-api.onrender.com/api/todos) → Should return an array of todos.  

---

## Create the React Client (Vite + Axios)

### Setup Steps
- Use Vite to scaffold a new React app.  
- Install `axios` for API requests.  
- Create an `.env` file to store your API base URL (e.g., `VITE_API_URL=https://ws3-api.onrender.com`).  
- Replace the default App component with one that fetches and posts todos using Axios.  

---

## Run the Project

### Start the API
In the `ws3-api` folder:
```bash
  npm start
```

### Start the Client
In the `ws3-client` folder:
```bash
  npm run dev
```
Then open the URL printed by Vite (usually `http://localhost:5173`).

It is important that both the **API** and **client** are running simultaneously.  

---

## Usage

1. Open your browser at `http://localhost:5173`.  
2. The app will fetch data from the Express API.  
3. A greeting message from the backend and a list of todos wil show up.  
4. Add a new todo using the input field and click **Add** — it will update automatically.  
5. Keep both the API (`http://localhost:4000`) and client running for full functionality.  

---

## Deploy on Render (Optional)

1. Push both folders (`ws3-api` and `ws3-client`) to GitHub.  
2. Create a **Web Service** on [Render.com](https://render.com/) for the API.  
   - Build command: `npm install`  
   - Start command: `npm start`
3. Create another Render project for the React client.  
   - Build command: `npm install && npm run build`  
   - Publish directory: `dist`
4. Update the `.env` in your client with your deployed API URL.  

---

## Summary

| Part | Tech | Description |
|------|------|--------------|
| Backend | Express + CORS | Simple JSON API for todos |
| Frontend | React (Vite) + Axios | Fetch and add todos via API |
| Deployment | Render | Host both projects online |

---

</details>

<br>
<br>

# WS-4: Hands-on Exercises
##  Express + Axios Search Demo

> A simple full-stack demo using **Express.js** on the backend and **Axios** for fetching live data from external APIs (GitHub Repositories and DummyJSON Products). It also includes a polished frontend UI that allows users to search, choose a source, limit results, and toggle **Show Less / Show All**.  

> **View the live website link [here](https://femi-axios-search.onrender.com/)**

<details>
<summary>👉Click to expand and see the details</summary>

## Front page
| DummyJSON Products| GitHub Repositories|
|-------------|--------------|
| ![DummyJSON Products](/img/DummyJson.png) | ![GitHub Repositories](/img/GitHub.png) |

---

##  Features

### Backend (Express + Axios)
- Serves static files from `/public`
- API routes under `/api`:
  - `/api/time` → returns the current server time
  - `/api/search` → performs live search from:
    - **DummyJSON API** (products)
    - **GitHub API** (repositories)
- Accepts query parameters:
  - `q` — search term
  - `src` — `"demo"` (DummyJSON) or `"github"`
  - `limit` — number of results to show (default: 3)
  - `showAll` — `"true"` to return all results
- Built-in error handling with rate-limit fallback messages

### Frontend (HTML + JS + CSS)
- Responsive layout with a clean, modern design
- Search form with options:
  - Choose source (Demo or GitHub)
  - Set number of items to fetch
- Results displayed as **cards**, not raw JSON
- Dynamic **Show More / Show Less** toggle
- Handling of API errors and loading state

---

## Tech Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js (Express.js 5) |
| **API Requests** | Axios |
| **External APIs** | DummyJSON, GitHub REST API |
| **Styling** | Custom modern CSS cards |

---

## Project Structure

```bash
├── public/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── package-lock.json
├── package.json
├── server.js
└── README.md
```

---

## Installation & Setup

### Clone this repository
```bash
git clone https://github.com/FemiAdesola/WS-FullStack.git
cd WS-FullStack/WS4
```

### Install dependencies
```bash
npm install
```

### Start the server
```bash
npm start
or
node server.js
```
By default, the app will run at:
```
http://localhost:3000
```
---

## API Endpoints

### `/api/time`
Returns the server’s current time.
```bash
GET /api/time
```

**Response:**
```json
{ "now": "2025-10-23T13:45:12.123Z" }
```
---

### `/api/search`
Performs a search on either **DummyJSON** or **GitHub**.

**Query Parameters:**
| Param | Type | Default | Description |
|--------|------|----------|-------------|
| `q` | string | `"phone"` | Search term |
| `src` | string | `"demo"` | `"demo"` or `"github"` |
| `limit` | number | `6` | Limit number of results |
| `showAll` | boolean | `false` | Return all available results |

**Example:**
```bash
GET /api/search?q=laptop&src=demo&limit=6
```

**Response Example (Demo Source):**
```json
{
  "source": "demo",
  "total": 90,
  "limit": 6,
  "showAll": false,
  "items": [
    {
      "title": "Laptop XYZ",
      "price": 1200,
      "brand": "BrandName",
      "rating": 4.5,
      "thumbnail": "https://i.dummyjson.com/data/laptop.jpg"
    }
  ]
}
```
---
## Usage

1. Open the app in your browser.
2. Enter a search term (e.g. *laptop*, *react*, *node*).
3. Choose a data source:
   - **Demo (DummyJSON)** → Fetches sample product data.
   - **GitHub** → Searches repositories on GitHub (may be rate-limited).
4. Click **Search** — results will appear as stylish cards.

Example routes:
- `/api/time` → returns server time.
- `/api/search?q=react&src=github` → returns GitHub repos.
- `/api/search?q=phone&src=demo` → returns product results.

---

## Frontend Features

| Feature | Description |
|----------|-------------|
| **Search Bar** | Enter a term (e.g., “phone”, “react”) |
| **Source Toggle** | Choose between DummyJSON or GitHub |
| **Limit Selector** | Choose how many items to show |
| **Show More / Less** | Toggle to view all or limited results |
| **Styled Cards** | Results are shown in beautiful, responsive cards |
| **Dynamic Updates** | No page reload — results update instantly |

---

## Example URLs

- [http://localhost:3000/api/time](http://localhost:3000/api/time)
- [http://localhost:3000/api/search?q=react&src=github](http://localhost:3000/api/search?q=react&src=github)
- [http://localhost:3000/api/search?q=phone&src=demo&limit=10](http://localhost:3000/api/search?q=phone&src=demo&limit=10)

---

## Author

Created as part of **WS4 Fullstack Exercise** using Express + Axios.


</details>

<br>
<br>

# 🎬 WS-5 Movie API  (full REST API)
##  Building the CRUD API with Mongoose Model

> A simple RESTful API built with **Node.js**, **Express**, and **MongoDB (Mongoose)** for managing movie data.  
You can **create**, **read**, **update**, and **delete** (CRUD) movies from a MongoDB database.

> **View the live API link [here](https://femi-movie-app.onrender.com/)**

* Note: Add the endpoint such as `api/movies` to view the data
   - For example
   `https://femi-movie-app.onrender.com/api/movies`

---

<details>
<summary>👉Click to expand and see the details</summary>


## 📁 Project Structure

```bash
ws5-movie-api/
│
├── controllers/
│   └── movieController.js     # Logic for CRUD movie operations
│
├── db/
│   └── db.js                  # MongoDB connection setup
├── img/            
│   ├── Create.png
│   ├── Delete.png
│   ├── GetAll.png
│   ├── GetById.png
│   └── Update.png
│
├── models/
│   └── movieModel.js          # Mongoose schema for Movie
│
├── routes/
│   └── movieRoutes.js         # API route definitions
│
├── .env                       # Environment variables (not included in repo)
├── package-lock.json          
├── package.json               # Dependencies and scripts
├── README.md              # Documentation
└── server.js                  # Main server entry point

```

---

## ⚙️ Prerequisites

Before running the project, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or later)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- [Git](https://git-scm.com/)
- [Postman](https://www.postman.com/) (for testing API endpoints)
- A code editor (e.g., [VS Code](https://code.visualstudio.com/))

---

## 🧩 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/FemiAdesola/WS-FullStack.git
cd WS-FullStack/WS5-Movie-REST-API
```

##  Movie Schema 
```js
// ===== Movie Schema =====
// Define the schema for a Movie document
const movieSchema = new mongoose.Schema(
    {
        title: { type: String, required: true }, // Movie title is required
        year: { type: Number, required: true }, // Release year of the movie is required
        director:{type:String, require: true } , // Director of the movie is required
        rating: Number // Movie rating
    },
    { timestamps: true }
);

```


### 2. Install Dependencies

```bash
npm install
```

---

## 🔐 Environment Variables

This project uses environment variables to manage database connections and configuration.

### Create a `.env` file:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/moviedb
PORT=4000
NODE_ENV=development
```

> If you’re using a local MongoDB instance:
> ```
> MONGODB_URI=mongodb://127.0.0.1:27017/moviedb
> ```

---

### 📄 Example `.env.example` file

Include this in your repository for reference:

```env
# Example .env file for WS-5 Movie API

# MongoDB connection URI (replace with your own)
MONGODB_URI=mongodb://127.0.0.1:27017/moviedb

# Server port
PORT=4000

# Environment (development or production)
NODE_ENV=development
```

---

## 🧭 Running the Server

### ▶️ For Mac users

```bash
npm start
```

If MongoDB is running locally, make sure to start it first:

```bash
brew services start mongodb-community
```

Then visit the API at:
* `http://localhost:4000`

---

### ▶️ For Windows users

1. Start MongoDB (if running locally):

   ```bash
   net start MongoDB
   ```

2. Then start the API server:

   ```bash
   npm start
   ```

Your server should now be live at:
* `http://localhost:4001`

---

## 🚀 API Usage

### Base URL
```
http://localhost:4001/api/movies
```

### Available Endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| **GET** | `/api/movies` | Retrieve all movies |
| **GET** | `/api/movies/:id` | Retrieve a single movie by ID |
| **POST** | `/api/movies` | Create a new movie |
| **PUT** | `/api/movies/:id` | Update an existing movie |
| **DELETE** | `/api/movies/:id` | Delete a movie by ID |

---

## Example Requests (using cURL)

### ➕ Create a Movie
```bash
curl -X POST http://localhost:4001/api/movies 
   -H "Content-Type: application/json"
   -d '{
   "title": "Inception", 
   "year": 2010, "director": 
   "Christopher Nolan", 
   "rating": 9
   }'
```

### 📜 Get All Movies
```bash
curl http://localhost:4001/api/movies
```

### 🔍 Get Movie by ID
```bash
curl http://localhost:4001/api/movies/<movie_id>
```

### ✏️ Update a Movie
```bash
curl -X PUT http://localhost:4001/api/movies/<movie_id> -H "Content-Type: application/json" -d '{"rating": 8.5}'
```

### ❌ Delete a Movie
```bash
curl -X DELETE http://localhost:4001/api/movies/<movie_id>
```

---

## 🧭 Postman Examples

To make testing easier, here are some **Postman screenshots** showing example API requests and responses.  
(Replace the image paths with your actual screenshots once captured.)

### 🟢 Create a Movie
![Create Movie Example](/WS5-movie-api/img/Create.png)

### 🟡 Get All Movies
![Get All Movies Example](/WS5-movie-api/img/GetAll.png)

### 🔵 Get Movie by ID
![Get Movie by ID Example](/WS5-movie-api/img/GetById.png)

### 🟠 Update Movie
![Update Movie Example](/WS5-movie-api/img/Update.png)

### 🔴 Delete Movie
![Delete Movie Example](/WS5-movie-api/img/Delete.png)

---

## 🧰 Tech Stack

- **Backend Framework:** Express.js  
- **Database:** MongoDB (Mongoose ODM)  
- **Environment Config:** dotenv  
- **Cross-Origin Handling:** CORS  

---

## 👤 Author

**Femi Adesola Oyinloye**  

---


## 💡 Notes

- Limit of 50 movies is applied when fetching all movies.  
- Errors are handled with appropriate HTTP status codes.  
- Ensure MongoDB is running before starting the API.  
- Replace `<movie_id>` in examples with a valid ObjectId from your database.

</details>