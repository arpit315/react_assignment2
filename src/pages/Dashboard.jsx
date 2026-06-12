import { useState } from 'react';
import { useDispatch } from 'react-redux';
import ProductCard from '../components/ProductCard';
import ProductForm from '../components/ProductForm';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import { addProduct, editProduct, removeProduct } from '../features/products/productSlice';

const Dashboard = ({
  products,
  loading,
  error,
  searchTerm,
  categoryFilter,
  sortBy,
  page,
  totalPages,
  totalProducts,
  onSearch,
  onCategoryChange,
  onSortChange,
  onPageChange,
  onOpenModal,
  onCloseModal,
  toast,
}) => {
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const openCreate = () => {
    setEditingProduct(null);
    setModalOpen(true);
    onOpenModal();
  };

  const openEdit = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
    onOpenModal();
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
    onCloseModal();
  };

  const handleSubmit = async (payload) => {
    try {
      if (editingProduct) {
        await dispatch(editProduct({ id: editingProduct.id, product: payload })).unwrap();
        toast.success('Product updated');
      } else {
        await dispatch(addProduct(payload)).unwrap();
        toast.success('Product added');
      }
      closeModal();
    } catch (err) {
      toast.error(err || 'Operation failed');
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete ${product.title}?`)) return;
    try {
      await dispatch(removeProduct(product.id)).unwrap();
      toast.success('Product deleted');
    } catch (err) {
      toast.error(err || 'Delete failed');
    }
  };

  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Redux Product Dashboard</p>
          <h1>Manage your store inventory</h1>
          <p className="subtle">Search, filter, sort, and update products from a single admin view.</p>
        </div>
        <button className="primary-button" onClick={openCreate}>Add Product</button>
      </header>

      <section className="stats-grid">
        <article className="stat-card"><strong>{totalProducts}</strong><span>Visible Products</span></article>
        <article className="stat-card"><strong>{products.length}</strong><span>Products on Page</span></article>
      </section>

      <section className="toolbar">
        <SearchBar value={searchTerm} onChange={onSearch} />
        <FilterBar categoryFilter={categoryFilter} sortBy={sortBy} onCategoryChange={onCategoryChange} onSortChange={onSortChange} />
      </section>

      {loading && <div className="loader">Loading products...</div>}
      {error && <div className="error-box">{error} <button className="ghost-button" onClick={() => window.location.reload()}>Retry</button></div>}

      {!loading && products.length === 0 && <div className="empty-state">No products found</div>}

      <section className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onEdit={openEdit} onDelete={handleDelete} />
        ))}
      </section>

      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />

      {modalOpen && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
            <ProductForm mode={editingProduct ? 'edit' : 'create'} initialData={editingProduct} onSubmit={handleSubmit} onCancel={closeModal} />
          </div>
        </div>
      )}
    </main>
  );
};

export default Dashboard;
