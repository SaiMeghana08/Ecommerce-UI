import { Component } from '@angular/core';
import { Product } from '../model/Product.model';
import { ProductService } from '../../Services/product-service';
import { CartService } from '../../Services/cart-service';
import {MatTableModule} from '@angular/material/table';
import { MatAnchor } from "@angular/material/button";
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart-details',
  imports: [MatTableModule, MatAnchor],
  templateUrl: './cart-details.html',
  styleUrl: './cart-details.css',
})
export class CartDetails {
  constructor(private cartService:CartService,private productService:ProductService,private router:Router
  ){
    this.getAllCartDetails();
  }
  displayedColumns: string[] = ['CartId', 'Name', 'Description', 'Category','Price','Actions'];
  cartDetails:any=[];
  getAllCartDetails(){
    this.cartService.getCartDetails().subscribe(
      (res)=>{
        console.log(res);
        this.cartDetails=res;
      },
      (err)=>{
        console.log(err);
      }
    )
  }
  checkOut(){
    this.router.navigate(['/placeOrder'], {
      queryParams: {
        singleOrder:false,
        productId: 0,
      },
    });
  
  //   this.productService.getProductDetails(false,0).subscribe(
  //     (res)=>{
  //       console.log(res);
  //     },(err)=>{
  //       console.log(err);
  //     }
  //   )
  }
  onDelete(ele:number){
    console.log(ele);
    this.cartService.deleteCartItem(ele).subscribe(
      (res)=>{
        console.log(res);
        this.getAllCartDetails();
      },(err)=>{
        console.log(err);
      }
    )
  }
  
}
