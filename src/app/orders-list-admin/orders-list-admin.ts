import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MyOrderDetails } from '../model/order.model';
import { CartService } from '../../Services/cart-service';
import { MatAnchor } from "@angular/material/button";

@Component({
  selector: 'app-orders-list-admin',
  imports: [MatTableModule, MatAnchor],
  templateUrl: './orders-list-admin.html',
  styleUrl: './orders-list-admin.css',
})
export class OrdersListAdmin {
  displayedColumns: string[] = ['ProductName','Name','Address','ContactNo.','Status','Actions'];
  orderDetails: MyOrderDetails[] = [];
  constructor(private cartService:CartService) {
    this.getOrders();
  }
  getOrders(){
    this.cartService.getAllOrders().subscribe(
      (res:MyOrderDetails[])=>{
        this.orderDetails=res;
        console.log(res);
      },(err)=>{
        console.log(err);
      }
    )
  }
  markDelivered(ele:number){
    this.cartService.updateStatus(ele).subscribe(
      (res)=>{
        console.log(res);
        this.getOrders();
      },(err)=>{
        console.log(err);
      }
    )
  }
}
