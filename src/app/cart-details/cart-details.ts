import { Component } from '@angular/core';
import { Product } from '../model/Product.model';
import { ProductService } from '../../Services/product-service';
import { CartService } from '../../Services/cart-service';
import {MatTableModule} from '@angular/material/table';
@Component({
  selector: 'app-cart-details',
  imports: [MatTableModule],
  templateUrl: './cart-details.html',
  styleUrl: './cart-details.css',
})
export class CartDetails {
  constructor(private cartService:CartService){
    this.getAllCartDetails();
  }
  displayedColumns: string[] = ['CartId', 'Name', 'Description', 'Category','Price'];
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
}
