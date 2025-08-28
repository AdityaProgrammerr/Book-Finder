import React from "react";

function PageButton({ active, disabled, children, onClick }) {
  const base = "px-3 py-2 rounded-lg border text-sm";
  const cls = active
    ? base + " bg-blue-600 text-white border-blue-600"
    : base + " bg-white text-slate-700 border-slate-200 hover:bg-slate-50";
  return (
    <button
      className={cls}
      onClick={onClick}
      disabled={disabled}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </button>
  );
}

export default function Pagination({ page, totalPages, onPageChange }) {
  const canPrev = page > 1;
  const canNext = page < totalPages;

  const go = (p) => () => onPageChange(p);

  const windowSize = 5;
  const start = Math.max(1, page - Math.floor(windowSize / 2));
  const end = Math.min(totalPages, start + windowSize - 1);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav className="flex items-center gap-2" aria-label="Pagination Navigation">
      <PageButton disabled={!canPrev} onClick={go(page - 1)}>Prev</PageButton>
      {pages.map((p) => (
        <PageButton key={p} active={p === page} onClick={go(p)}>{p}</PageButton>
      ))}
      <PageButton disabled={!canNext} onClick={go(page + 1)}>Next</PageButton>
      <span className="ml-2 text-sm text-slate-600">Page {page} / {totalPages}</span>
    </nav>
  );
}
