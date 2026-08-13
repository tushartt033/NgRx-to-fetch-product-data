export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string; // Changed from 'image'
  description: string; // Optional: Added description since this API provides it
}

// New interface to handle the API response structure
export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}