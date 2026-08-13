// import { ApplicationConfig } from '@angular/core';
// import { provideHttpClient } from '@angular/common/http';
// import { provideStore } from '@ngrx/store';
// import { provideEffects } from '@ngrx/effects';

// import { productReducer } from './products/reducers/product.reducer';
// import { ProductEffects } from './products/effects/product.effects';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideHttpClient(), // Required for API calls
//     provideStore({ products: productReducer }), // Register Reducer
//     provideEffects([ProductEffects]) // Register Effects
//   ]
// };

import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http'; // <--- MAKE SURE THIS IS IMPORTED
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { productReducer } from './products/reducers/product.reducer';
import { ProductEffects } from './products/effects/product.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(), // <--- MAKE SURE THIS IS HERE
    provideStore({ products: productReducer }),
    provideEffects([ProductEffects])
  ]
};