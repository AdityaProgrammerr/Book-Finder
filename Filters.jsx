import React from "react";

export default function Filters({ author, onAuthor, year, onYear }) {
  return (
    <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
      <div className="flex flex-col gap-1">
        <label htmlFor="author" className="text-sm text-slate-600">Filter by author (optional)</label>
        <input
          id="author"
          type="text"
          placeholder="eg. J. K. Rowling"
          value={author}
          onChange={(e) => onAuthor(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="year" className="text-sm text-slate-600">Filter by first published year (optional)</label>
        <input
          id="year"
          type="number"
          inputMode="numeric"
          min="0"
          placeholder="eg. 1997"
          value={year}
          onChange={(e) => onYear(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
