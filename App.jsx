import React, { useEffect, useMemo, useRef, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import Filters from "./components/Filters.jsx";
import BookList from "./components/BookList.jsx";
import Pagination from "./components/Pagination.jsx";

const PAGE_SIZE = 20;

export default function App() {
  const [query, setQuery] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [docs, setDocs] = useState([]);
  const [numFound, setNumFound] = useState(0);
  const [page, setPage] = useState(1); // UI page (1-based)
  const abortRef = useRef(null);

  const totalPages = useMemo(() => {
    const items = docs.length || 0;
    return Math.max(1, Math.ceil(items / PAGE_SIZE));
  }, [docs]);

  useEffect(() => {
    // reset pagination on new search
    setPage(1);
  }, [query, author, year]);

  useEffect(() => {
    const fetchBooks = async () => {
      if (!query && !author && !year) {
        setDocs([]);
        setNumFound(0);
        setError("");
        return;
      }
      setLoading(true);
      setError("");

      // cancel previous request
      if (abortRef.current) abortRef.current.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const params = new URLSearchParams();
      if (query) params.set("title", query);
      if (author) params.set("author", author);
      // Open Library doesn't support direct 'year' field as a param for all, but it supports 'first_publish_year' query in 'q'.
      // We'll pass it as a 'q' filter when year is present.
      if (year) {
        const yearNum = parseInt(year, 10);
        if (!Number.isNaN(yearNum)) {
          params.set("q", `first_publish_year:${yearNum}`);
        }
      }
      params.set("limit", "100"); // cap results per API page
      params.set("page", "1");

      const url = `https://openlibrary.org/search.json?${params.toString()}`;

      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setDocs(Array.isArray(data.docs) ? data.docs : []);
        setNumFound(data.numFound ?? 0);
      } catch (e) {
        if (e.name !== "AbortError") {
          console.error(e);
          setError("Something went wrong. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    const t = setTimeout(fetchBooks, 400); // debounce
    return () => clearTimeout(t);
  }, [query, author, year]);

  const pagedDocs = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return docs.slice(start, start + PAGE_SIZE);
  }, [page, docs]);

  return (
    <div className="min-h-screen">
      <header className="bg-white/70 backdrop-blur sticky top-0 z-10 border-b">
        <div className="container-narrow py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">📚 Book Finder</h1>
          <a
            className="text-sm text-blue-600 hover:underline"
            href="https://openlibrary.org/developers/api"
            target="_blank" rel="noreferrer"
          >
            Powered by Open Library
          </a>
        </div>
      </header>

      <main className="container-narrow py-6 flex flex-col gap-4">
        <section className="rounded-2xl bg-white p-4 shadow-soft">
          <SearchBar value={query} onChange={setQuery} />
          <Filters author={author} onAuthor={setAuthor} year={year} onYear={setYear} />
        </section>

        <section aria-live="polite" className="rounded-2xl bg-white p-4 shadow-soft">
          {loading && (
            <div className="flex items-center gap-2 text-slate-600">
              <span className="animate-spin inline-block w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full" />
              <span>Searching books…</span>
            </div>
          )}

          {error && !loading && (
            <div className="text-red-600">{error}</div>
          )}

          {!loading && !error && (
            <>
              <div className="mb-3 text-sm text-slate-600">
                {numFound > 0
                  ? <>Showing <strong>{docs.length}</strong> of <strong>{numFound}</strong> matches.</>
                  : <>Type a title, author, or year to begin.</>}
              </div>
              <BookList items={pagedDocs} />
              {docs.length > PAGE_SIZE && (
                <div className="mt-4">
                  <Pagination
                    page={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                </div>
              )}
            </>
          )}
        </section>

        <footer className="py-6 text-center text-xs text-slate-500">
          Built for Aganitha UI Take-Home • Candidate ID: Naukri0925
        </footer>
      </main>
    </div>
  );
}
