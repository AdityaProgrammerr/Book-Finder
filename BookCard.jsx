import React from "react";

function coverUrl(doc) {
  if (doc.cover_i) {
    return `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`;
  }
  // try via edition key (OLID) if exists, else placeholder
  if (doc.edition_key && doc.edition_key.length > 0) {
    return `https://covers.openlibrary.org/b/olid/${doc.edition_key[0]}-M.jpg`;
  }
  return "https://placehold.co/200x300?text=No+Cover";
}

export default function BookCard({ doc }) {
  const title = doc.title ?? "Untitled";
  const authors = Array.isArray(doc.author_name) ? doc.author_name.join(", ") : "Unknown author";
  const year = doc.first_publish_year ?? "—";
  const editionCount = doc.edition_count ?? 0;

  return (
    <article className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden flex flex-col">
      <img
        src={coverUrl(doc)}
        alt={`Cover of ${title}`}
        className="w-full aspect-[2/3] object-cover"
        loading="lazy"
      />
      <div className="p-3 flex flex-col gap-2">
        <h3 className="font-semibold line-clamp-2 min-h-[3.25rem]">{title}</h3>
        <p className="text-sm text-slate-600">{authors}</p>
        <div className="mt-auto flex items-center justify-between text-xs text-slate-500">
          <span>First pub: {year}</span>
          <span>{editionCount} editions</span>
        </div>
        {doc.key && (
          <a
            href={`https://openlibrary.org${doc.key}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-center rounded-xl bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
          >
            View on Open Library
          </a>
        )}
      </div>
    </article>
  );
}
