import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../api/apiClient';
import { Product, Category } from '../../types';

interface ProductState {
    products: Product[];
    categories: Category[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
    searchQuery: string;
    selectedCategoryId: number | null;
}

const initialState: ProductState = {
    products: [],
    categories: [],
    status: 'idle',
    error: null,
    searchQuery: '',
    selectedCategoryId: null,
};

export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (params?: { title?: string; categoryId?: number; price?: number; price_min?: number; price_max?: number }) => {
        let url = '/products';
        if (params) {
            const qs = Object.entries(params)
                .filter(([_, value]) => value !== undefined)
                .map(([key, value]) => `${key}=${value}`)
                .join('&');
            if (qs) url += `?${qs}`;
        }
        const response = await apiClient.get<Product[]>(url);
        return response.data;
    }
);

export const fetchCategories = createAsyncThunk(
    'products/fetchCategories',
    async () => {
        const response = await apiClient.get<Category[]>('/categories');
        return response.data;
    }
);

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.searchQuery = action.payload;
        },
        setSelectedCategoryId: (state, action: PayloadAction<number | null>) => {
            state.selectedCategoryId = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.products = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to fetch products';
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
            });
    },
});

export const { setSearchQuery, setSelectedCategoryId } = productSlice.actions;
export default productSlice.reducer;
