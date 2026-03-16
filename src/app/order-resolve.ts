import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, MaybeAsync, RedirectCommand, Resolve, RouterStateSnapshot } from '@angular/router';
import { Product } from './model/Product.model';
import { ProductService } from '../Services/product-service';
import { map } from 'rxjs';
import { Imageprocessing } from '../Services/imageprocessing';

@Injectable({
  providedIn: 'root',
})
export class OrderResolve implements Resolve<Product[]>{
  constructor(private productService:ProductService,private image:Imageprocessing){}
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<Product[] | RedirectCommand> {
    const id=Number(route.queryParams['productId']);
    const isSingleOrder=route.queryParams['singleOrder']=='true';
    console.log(id);
    return this.productService.getProductDetails(isSingleOrder,id)
    .pipe(
       map((x: Product[]) =>
          x.map((p: Product) => this.image.createImages(p))
        )
    );
  }

}
