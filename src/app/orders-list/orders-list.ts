import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { CartService } from '../../Services/cart-service';
import { MyOrderDetails } from '../model/order.model';

@Component({
  selector: 'app-orders-list',
  imports: [MatTableModule],
  templateUrl: './orders-list.html',
  styleUrl: './orders-list.css',
})
export class OrdersList {
  displayedColumns: string[] = ['Name','Address','ContactNo.','Amount','Status'];
  orderDetails:MyOrderDetails[]=[];
  constructor(private cartService:CartService){
    this.orderDetail();
  }
  orderDetail(){
    this.cartService.getOrderDetails().subscribe(
      (res:MyOrderDetails[])=>{
        console.log(res);
        this.orderDetails=res;
      },(err)=>{
        console.log(err);
      }
    )
  }
}
