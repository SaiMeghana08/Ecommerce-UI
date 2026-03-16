import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../model/Product.model';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-view-details-more',
  imports: [MatGridListModule, CommonModule, MatButtonModule],
  templateUrl: './view-details-more.html',
  styleUrl: './view-details-more.css',
})
export class ViewDetailsMore implements OnInit {
  productSelectedIndex = 0;
  Product: Product = {
    product_id: 0,
    product_name: '',
    product_desc: '',
    actual_price: 0,
    discount_price: 0,
    category: '',
    productImages: [],
  };
  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
  ) {}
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
        singleOrder: true,
        productId: productId,
      },
    });
  }
}
