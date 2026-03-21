import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { OrderDetails } from '../model/Order-Details.model';
import { ProductService } from '../../Services/product-service';
import { OrderResolve } from '../order-resolve';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../model/Product.model';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-place-order',
  imports: [
    MatGridListModule,
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    CommonModule,
    FormsModule
  ],
  templateUrl: './place-order.html',
  styleUrl: './place-order.css',
})
export class PlaceOrder implements OnInit {

  productDetails: Product[] = [];
  constructor(
    private productService: ProductService,
    private ActivatedRoute: ActivatedRoute,
    private router:Router
  ) {}
  isSingleOrder:boolean=false;
  ngOnInit() {
    this.productDetails = this.ActivatedRoute.snapshot.data['productDetails'];
    this.isSingleOrder = this.ActivatedRoute.snapshot.paramMap.get("isSingleOrder") === 'true';
    console.log(this.productDetails);
    this.productDetails.forEach((x) => {
      if (x.productId !== null) {
        this.OrderDetails.orderQuantities.push(
          {
            productId: x.productId,
            quantity: 1
          }
        );
      }
      console.log(this.OrderDetails);
    });
  }
  OrderDetails: OrderDetails = {
    fullName: '',
    fullAddress: '',
    contactNumber: '',
    alternateContactNumber: '',
    orderQuantities: [],
  };
  onSubmit(OrderForm: NgForm) {
    console.log(this.OrderDetails);
    this.productService.placeOrder(this.OrderDetails,this.isSingleOrder).subscribe(
      (res) => {
        OrderForm.reset();
        this.router.navigate(["/orderConfirm"]);
      },
      (err) => {
        console.log(err);
      },
    );
  }
  totalCalculate(productId:number,discountPrice:number){
    const filteredOne=this.OrderDetails.orderQuantities.filter(
      (p)=>p.productId===productId
    );
    return filteredOne[0].quantity*discountPrice;
  }
  getQuantity(productId:number){
    const filteredOne=this.OrderDetails.orderQuantities.filter(
      (p)=>p.productId===productId
    );
    return filteredOne[0].quantity;
  }
  onQuantityChange(value:String,productId:number){
    const val=Number(value);
    this.OrderDetails.orderQuantities.filter(
      (q)=>q.productId===productId
    )[0].quantity=val;
  }
  grandTotal(){
    let grandTotal=0;
    this.OrderDetails.orderQuantities.forEach(
      (productQuantity)=>{
        const price=this.productDetails.filter(product=>product.productId===productQuantity.productId)[0].discountPrice;
        grandTotal=grandTotal+price*productQuantity.quantity;
      }
    )
    return grandTotal;
  }
}
