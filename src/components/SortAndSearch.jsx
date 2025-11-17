import React from 'react';

export default function SortAndSearch({ search, setSearch, sort, setSort }) {
  return (
    <div className="controls">
      <input
        className="input search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search posts by title..."
      />
      <select className="input sort-select" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="newest">Sort: Newest</option>
        <option value="oldest">Sort: Oldest</option>
        <option value="upvotes-desc">Sort: Upvotes ↓</option>
        <option value="upvotes-asc">Sort: Upvotes ↑</option>
      </select>
    </div>
  );
}
