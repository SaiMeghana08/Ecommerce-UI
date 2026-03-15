import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../Services/product-service';
import { Product } from '../model/Product.model';
import { Imageprocessing } from '../../Services/imageprocessing';
import { map } from 'rxjs';
import {MatGridListModule} from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { MatAnchor } from "@angular/material/button";
import {MatButtonModule} from '@angular/material/button';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [MatGridListModule, CommonModule, MatAnchor],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  

productDetails: Product[] = [];
  constructor(
    private productService: ProductService,
    private image: Imageprocessing,
    private router:Router
  ) {
    
  }
  ngOnInit(): void {
      this.getAllProducts();
  }
  getAllProducts() {
    this.productService
      .getAllProds()
      .pipe(
        map((products: Product[]) => {
          return products.map((product) => this.image.createImages(product));
        }),
      )
      .subscribe(
        (response: any) => {
          this.productDetails = response;
          console.log(this.productDetails);
          console.log(response);
        },
        (err: any) => {
          console.error('Error fetching products:', err);
        },
      );
  }
  viewPath(id:any){
    this.router.navigate(['/viewDetails'],{queryParams:{id:id}});
  }
}
