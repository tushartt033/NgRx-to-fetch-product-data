// import { Injectable, inject } from '@angular/core';
// import { Actions, createEffect, ofType } from '@ngrx/effects';
// import { of } from 'rxjs';
// import { map, mergeMap, catchError } from 'rxjs/operators';
// import { ProductService } from '../services/product.service';
// import * as ProductActions from '../actions/product.actions';

// @Injectable()
// export class ProductEffects {
//   private actions$ = inject(Actions);
//   private productService = inject(ProductService);

//   loadProducts$ = createEffect(() =>
//     this.actions$.pipe(
//       ofType(ProductActions.loadProducts),
//       mergeMap(() =>
//         this.productService.getProducts().pipe(
//           map((products) => ProductActions.loadProductsSuccess({ products })),
//           catchError((error) =>
//             of(ProductActions.loadProductsFailure({ error: error.message }))
//           )
//         )
//       )
//     )
//   );
// }

import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
// 1. Import 'delay'
import { map, mergeMap, catchError, delay } from 'rxjs/operators';
import { ProductService } from '../services/product.service';
import * as ProductActions from '../actions/product.actions';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private productService = inject(ProductService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      mergeMap(() =>
        this.productService.getProducts().pipe(
          // 2. Add a 2000ms (2 second) delay here
          delay(1000),
          
          map((products) => ProductActions.loadProductsSuccess({ products })),
          catchError((error) =>
            of(ProductActions.loadProductsFailure({ error: error.message }))
          )
        )
      )
    )
  );
}