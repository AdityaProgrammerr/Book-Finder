import React from "react";
import BookCard from "./BookCard.jsx";

export default function BookList({ items }) {
  if (!items || items.length === 0) {
    return <p className="text-slate-600">No books to show.</p>;
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {items.map((doc, idx) => (
        <BookCard key={(doc.key ?? 'k') + '-' + idx} doc={doc} />
      ))}
    </div>
  );
}
