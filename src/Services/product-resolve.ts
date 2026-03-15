import { Injectable } from '@angular/core';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  Resolve,
  RouterStateSnapshot,
} from '@angular/router';
import { map, Observable, of } from 'rxjs';
import { Product } from '../app/model/Product.model';
import { ProductService } from './product-service';
import { Imageprocessing } from './imageprocessing';

@Injectable({
  providedIn: 'root',
})
export class ProductResolve implements Resolve<any> {
  constructor(
    private activatedRoute: ActivatedRoute,
    private productService: ProductService,
    private image:Imageprocessing
  ) {}
  resolve(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): Observable<Product> {
    const id = route.queryParams['id'];
    if (id) {
      return this.productService.getProdById(id).pipe(map((p:Product)=>{
        return this.image.createImages(p);
      }));
    } else {
      return of(this.getProdDetails());
    }
  }
  getProdDetails() {
    return {
      product_id:null,
      product_name: '',
      product_desc: '',
      actual_price: 0,
      discount_price: 0,
      category: '',
      productImages: [],
    };
  }
}
