import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from '../models/product.model';

// Matches the key defined in app.config.ts
export const selectProductState = createFeatureSelector<ProductState>('products');

export const selectAllProducts = createSelector(
  selectProductState,
  (state) => state.products
);

export const selectLoading = createSelector(
  selectProductState,
  (state) => state.loading
);

export const selectError = createSelector(
  selectProductState,
  (state) => state.error
);
