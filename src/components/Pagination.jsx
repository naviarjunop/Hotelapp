function getPages(page, total, size = 5) {
  let end = Math.min(total, Math.max(1, page - Math.floor(size / 2)) + size - 1);
  const start = Math.max(1, end - size + 1);
  end = Math.min(total, end);
  const pages = [];
  for (let i = start; i <= end; i++) pages.push(i);
  return pages;
}

function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        «
      </button>

      {getPages(page, totalPages).map((p) => (
        <button
          key={p}
          type="button"
          className={p === page ? 'active' : ''}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        »
      </button>
    </nav>
  );
}

export default Pagination;