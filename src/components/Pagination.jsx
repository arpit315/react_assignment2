const Pagination = ({ page, totalPages, onPageChange }) => (
  <div className="pagination-row">
    <button className="ghost-button" disabled={page === 1} onClick={() => onPageChange(page - 1)}>Previous</button>
    {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
      <button
        key={number}
        className={number === page ? 'page-button active' : 'page-button'}
        onClick={() => onPageChange(number)}
      >
        {number}
      </button>
    ))}
    <button className="ghost-button" disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>Next</button>
  </div>
);

export default Pagination;
