import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
      <label className="sr-only" htmlFor="search">Search books</label>
      <input
        id="search"
        type="text"
        placeholder="Search by title…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
