// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { Product } from '../models/product.model';

// @Injectable({
//   providedIn: 'root'
// })
// export class ProductService {
//   // Using a free fake API for demonstration
//   private apiUrl = 'https://dummyjson.com/products/category/smartphones';

//   constructor(private http: HttpClient) {}

//   getProducts(): Observable<Product[]> {
//     return this.http.get<Product[]>(this.apiUrl);
//   }
// }


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Product, ProductResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://dummyjson.com/products/category/smartphones';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    console.log('API Call Initiated...'); // 1. Check if this prints
    return this.http.get<ProductResponse>(this.apiUrl).pipe(
      tap(response => console.log('Raw API Response:', response)), // 2. Check if raw data arrives
      map((response) => response.products),
      tap(products => console.log('Mapped Products:', products)) // 3. Check if mapped data exists
    );
  }
}