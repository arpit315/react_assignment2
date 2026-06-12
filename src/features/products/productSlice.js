import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../services/productApi';

const initialState = {
  products: [],
  loading: false,
  error: null,
  searchTerm: '',
  categoryFilter: 'All',
  sortBy: 'default',
  page: 1,
  pageSize: 8,
};

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await getProducts();
  return response.data;
});

export const addProduct = createAsyncThunk('products/addProduct', async (product, { rejectWithValue }) => {
  try {
    const response = await createProduct(product);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.message || 'Unable to add product');
  }
});

export const editProduct = createAsyncThunk('products/editProduct', async ({ id, product }, { rejectWithValue }) => {
  try {
    const response = await updateProduct(id, product);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.message || 'Unable to update product');
  }
});

export const removeProduct = createAsyncThunk('products/removeProduct', async (id, { rejectWithValue }) => {
  try {
    await deleteProduct(id);
    return id;
  } catch (error) {
    return rejectWithValue(error.message || 'Unable to delete product');
  }
});

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.page = 1;
    },
    setCategoryFilter: (state, action) => {
      state.categoryFilter = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.products = [action.payload, ...state.products];
      })
      .addCase(editProduct.fulfilled, (state, action) => {
        state.products = state.products.map((item) => item.id === action.payload.id ? action.payload : item);
      })
      .addCase(removeProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((item) => item.id !== action.payload);
      });
  },
});

export const { setSearchTerm, setCategoryFilter, setSortBy, setPage } = productSlice.actions;
export default productSlice.reducer;
