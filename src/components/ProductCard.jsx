const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <article className="card">
      <img src={product.image} alt={product.title} className="card-image" />
      <div className="card-body">
        <div className="card-header-row">
          <span className="badge">{product.category}</span>
          <span className="price">${product.price.toFixed(2)}</span>
        </div>
        <h3 className="card-title">{product.title}</h3>
        <p className="card-description">{product.description.slice(0, 90)}...</p>
        <div className="card-footer-row">
          <span className="rating">⭐ {product.rating?.rate ?? 0}</span>
          <div className="button-row">
            <button className="ghost-button" onClick={() => onEdit(product)}>Edit</button>
            <button className="danger-button" onClick={() => onDelete(product)}>Delete</button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
