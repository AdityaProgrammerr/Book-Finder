# Book Finder (React + Vite + Tailwind)

A clean, responsive web app to search books using the **Open Library Search API**.

**Candidate:** Aditya Santosh Akolkar  
**Candidate ID:** `Naukri0925`  
**Company:** Aganitha Cognitive Solutions — UI Take-Home Challenge

## ✨ Features
- Search by **title** with optional filters for **author** and **first published year**.
- Fast UX with **debounced** API calls and graceful **loading/error** states.
- **Responsive** card grid with book cover, author(s), first publish year and editions.
- **Pagination** (client-side) for a better browsing experience.
- Direct link to each book’s page on Open Library.

## 🧰 Tech Stack
- React + Vite
- Tailwind CSS
- Open Library Search API

## 🔗 API
- Search endpoint: `https://openlibrary.org/search.json?title={title}&author={author}`  
- Covers: `https://covers.openlibrary.org/b/id/{cover_i}-M.jpg`

> Note: When a year is provided, the app adds a `q=first_publish_year:{year}` filter to the request.

## 🚀 Running Locally
```bash
# 1) Install deps
npm install

# 2) Start dev server
npm run dev
# Then open the printed local URL (usually http://localhost:5173)
```

## 📦 Build
```bash
npm run build
npm run preview
```

## ☁️ Deploy (Any of the below)
### Vercel
1. Create a new Vercel project, import the repository or upload these files.
2. Framework preset: **Vite** (defaults are fine).  
3. Deploy — no env vars required.

### Netlify
1. New site from Git → select repository or drag-n-drop the folder.  
2. Build command: `npm run build`  
3. Publish directory: `dist`

### CodeSandbox
1. Go to https://codesandbox.io/  
2. Create Sandbox → **Import from ZIP** (drag and drop the provided ZIP).  
3. The dev server will run automatically.

## 🧪 Testing Checklist
- [ ] Search by title returns results.
- [ ] Filter by author narrows results.
- [ ] Year filter works (if present in Open Library data).
- [ ] Loading state shows spinner.
- [ ] No-results message is shown when appropriate.
- [ ] Pagination buttons work and are accessible.
- [ ] Mobile layout works on small screens.

## 📝 Notes for Reviewers
- Keeps dependencies minimal; no additional libraries introduced.
- Pagination uses client-side paging over up to 100 results from a single API page.
- All network calls use **AbortController** and **debounce** for a smooth UX.

