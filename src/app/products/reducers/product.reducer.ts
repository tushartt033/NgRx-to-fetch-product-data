import { createReducer, on } from '@ngrx/store';
import { ProductState } from '../models/product.model';
import * as ProductActions from '../actions/product.actions';

export const initialState: ProductState = {
  products: [],
  loading: false, // Initial loading state
  error: null
};

export const productReducer = createReducer(
  initialState,
  // 1. When loading starts: set loading true, clear errors
  on(ProductActions.loadProducts, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  // 2. On success: stop loading, populate products
  on(ProductActions.loadProductsSuccess, (state, { products }) => ({
    ...state,
    loading: false,
    products: products
  })),
  // 3. On failure: stop loading, set error
  on(ProductActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error: error
  }))
);
