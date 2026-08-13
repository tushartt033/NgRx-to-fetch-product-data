import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { loadProducts } from './products/actions/product.actions';
import { selectAllProducts, selectLoading, selectError } from './products/selectors/product.selectors';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Smartphones</h1>

      <div *ngIf="loading$ | async" class="spinner-container">
        <div class="loader"></div>
        <p>Loading please wait...</p>
      </div>

      <div *ngIf="error$ | async as error" class="error">
        Error: {{ error }}
      </div>

      <ul *ngIf="!(loading$ | async)" class="product-list">
        <li *ngFor="let product of products$ | async" class="product-item">
          <img [src]="product.thumbnail" alt="{{ product.title }}" class="thumb">
          <div class="details">
            <span class="product-title">{{ product.title }}</span>
            <span class="product-price">\${{ product.price }}</span>
          </div>
        </li>
      </ul>
    </div>
  `,
styles: [`
    /* 1. Background: Deep Charcoal (#121A1B) to Sage (#A7AA63) */
    :host {
      display: block;
      min-height: 100vh;
      background: linear-gradient(135deg, #121A1B 0%, #A7AA63 100%);
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      padding: 40px 20px;
    }

    /* 2. Glassmorphism Container */
    .container {
      /* Semi-transparent Bone color */
      background: rgba(234, 230, 210, 0.1); 
      backdrop-filter: blur(16px); /* The "Glass" blur effect */
      -webkit-backdrop-filter: blur(16px);
      
      padding: 30px;
      width:95%;
      max-width: 900px;
      margin: 0 auto;
      border-radius: 16px;
      
      /* Subtle border using Bone with low opacity */
      border: 1px solid rgba(234, 230, 210, 0.2);
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
    }

    /* Headings in Bone (#EAE6D2) */
    h1 {
      font-family: 'OffBit', sans-serif;
      text-align: center;
      color: #EAE6D2; 
      margin-bottom: 25px;
      font-weight: 300;
      letter-spacing: 2px;
      text-transform: uppercase;
    }

    /* Spinner: Mixing Olive (#505039) and Sage (#A7AA63) */
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
      color: #EAE6D2; /* Bone text */
      font-weight: 300;
    }

    .loader {
      border: 4px solid rgba(80, 80, 57, 0.3); /* Olive transparent */
      border-top: 4px solid #A7AA63; /* Sage highlight */
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1s linear infinite;
      margin-bottom: 15px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Product List */
    .product-list { list-style: none; padding: 0; }
    
    .product-item { 
      /* Separator using transparent Olive */
      border-bottom: 1px solid rgba(80, 80, 57, 0.3); 
      padding: 20px 0; 
      display: flex; 
      align-items: center; 
      gap: 20px; 
      transition: background 0.3s ease;
      animation: fadeIn 0.6s ease-out;
      border-radius: 8px;
    }

    .product-item:hover {
      /* Subtle highlight on hover */
      background: rgba(234, 230, 210, 0.05);
    }

    .product-item:last-child { border-bottom: none; }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .thumb { 
      width: 70px; 
      height: 70px; 
      object-fit: cover; 
      border-radius: 8px; 
      /* Border using Olive */
      border: 1px solid #505039; 
      background: #EAE6D2; /* Bone background for transparent images */
      padding: 4px;
    }

    .details { display: flex; flex-direction: column; gap: 4px; }
    
    .product-title { 
      font-weight: 500; 
      font-size: 1.1rem; 
      color: #EAE6D2; /* Bone text */
      letter-spacing: 0.5px;
    }
    
    .product-price { 
      color: #A7AA63; /* Sage Green for price (stands out on dark) */
      font-weight: 600; 
      font-size: 1.2rem;
    }

    .error { color: #ff6b6b; text-align: center; font-weight: bold; }
  `]
})
export class App implements OnInit {
  private store = inject(Store);

  products$ = this.store.select(selectAllProducts);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  ngOnInit() {
    this.store.dispatch(loadProducts());
  }
}
