import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../model/Product.model';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { ProductService } from '../../Services/product-service';
import { CartService } from '../../Services/cart-service';
@Component({
  selector: 'app-view-details-more',
  imports: [MatGridListModule, CommonModule, MatButtonModule,CommonModule],
  templateUrl: './view-details-more.html',
  styleUrl: './view-details-more.css',
})
export class ViewDetailsMore implements OnInit {
  productSelectedIndex = 0;
  Product: Product = {
    productId: null,
    productName: '',
    productDesc: '',
    actualPrice: 0,
    discountPrice: 0,
    category: '',
    productImages: []
  };
  isSingleOrder:boolean=true;
  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private productService:ProductService,
    private cartService:CartService
  ) {}
  isCartAdded:boolean=false;
  ngOnInit() {
    this.Product = this.activatedRoute.snapshot.data['product'];
    
    console.log(this.Product);
  }
  changeIndex(index: number) {
    this.productSelectedIndex = index;
  }
  placeOrder(productId: any) {
    console.log("Buy Now clicked", productId);
    this.router.navigate(['/placeOrder'], {
      queryParams: {
        singleOrder: this.isSingleOrder,
        productId: productId,
      },
    });
  }
  addtocart(productId:any){
    this.cartService.addtocart(productId).subscribe(
      (res)=>{
        this.isCartAdded=true;
        console.log(res);
      },
      (err)=>{
        console.log(err);
      }
    )
  }
}
