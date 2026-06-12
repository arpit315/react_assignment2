import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Dashboard from './pages/Dashboard';
import { fetchProducts, setSearchTerm, setCategoryFilter, setSortBy, setPage } from './features/products/productSlice';

function App() {
  const dispatch = useDispatch();
  const { products, loading, error, searchTerm, categoryFilter, sortBy, page, pageSize } = useSelector((state) => state.products);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.toLowerCase();
    let list = products.filter((product) =>
      product.title.toLowerCase().includes(term)
    );

    if (categoryFilter !== 'All') {
      list = list.filter((product) => product.category === categoryFilter);
    }

    if (sortBy === 'low') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'az') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'za') {
      list = [...list].sort((a, b) => b.title.localeCompare(a.title));
    }

    return list;
  }, [products, searchTerm, categoryFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const pagedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

  useEffect(() => {
    if (page > totalPages) dispatch(setPage(1));
  }, [page, totalPages, dispatch]);

  return (
    <>
      <Dashboard
        products={pagedProducts}
        loading={loading}
        error={error}
        searchTerm={searchTerm}
        categoryFilter={categoryFilter}
        sortBy={sortBy}
        page={page}
        totalPages={totalPages}
        totalProducts={filteredProducts.length}
        onSearch={(value) => dispatch(setSearchTerm(value))}
        onCategoryChange={(value) => { dispatch(setCategoryFilter(value)); dispatch(setPage(1)); }}
        onSortChange={(value) => dispatch(setSortBy(value))}
        onPageChange={(value) => dispatch(setPage(value))}
        isModalOpen={isModalOpen}
        onOpenModal={() => setIsModalOpen(true)}
        onCloseModal={() => setIsModalOpen(false)}
        toast={toast}
      />
      <ToastContainer position="top-right" autoClose={2500} />
    </>
  );
}

export default App;
