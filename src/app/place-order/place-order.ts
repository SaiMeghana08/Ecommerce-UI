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
import { CartService } from '../../Services/cart-service';
declare var Razorpay: any;
@Component({
  selector: 'app-place-order',
  imports: [
    MatGridListModule,
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    CommonModule,
    FormsModule,
  ],
  templateUrl: './place-order.html',
  styleUrl: './place-order.css',
})
export class PlaceOrder implements OnInit {
  productDetails: Product[] = [];
  constructor(
    private productService: ProductService,
    private ActivatedRoute: ActivatedRoute,
    private router: Router,
    private cartService: CartService,
  ) {}
  isSingleOrder: boolean = false;
  ngOnInit() {
    this.productDetails = this.ActivatedRoute.snapshot.data['productDetails'];
    this.isSingleOrder =
      this.ActivatedRoute.snapshot.paramMap.get('isSingleOrder') === 'true';
    console.log(this.productDetails);
    this.productDetails.forEach((x) => {
      if (x.productId !== null) {
        this.OrderDetails.orderQuantities.push({
          productId: x.productId,
          quantity: 1,
        });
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
    this.payNow();
  }
  totalCalculate(productId: number, discountPrice: number) {
    const filteredOne = this.OrderDetails.orderQuantities.filter(
      (p) => p.productId === productId,
    );
    return filteredOne[0].quantity * discountPrice;
  }
  getQuantity(productId: number) {
    const filteredOne = this.OrderDetails.orderQuantities.filter(
      (p) => p.productId === productId,
    );
    return filteredOne[0].quantity;
  }
  onQuantityChange(value: String, productId: number) {
    const val = Number(value);
    this.OrderDetails.orderQuantities.filter(
      (q) => q.productId === productId,
    )[0].quantity = val;
  }
  grandTotal() {
    let grandTotal = 0;
    this.OrderDetails.orderQuantities.forEach((productQuantity) => {
      const price = this.productDetails.filter(
        (product) => product.productId === productQuantity.productId,
      )[0].discountPrice;
      grandTotal = grandTotal + price * productQuantity.quantity;
    });
    return grandTotal;
  }

  payNow() {
    const amount = this.grandTotal();

    if (amount <= 500000) {
      // Normal payment
      this.cartService.createTransaction(amount).subscribe((res: any) => {
        console.log('Response:', res);
        this.openTransactionModal(res); // 🔥 THIS WAS MISSING
      });
    } else {
      // Split payment
      this.splitPayment(amount);
    }
  }
  splitPayment(totalAmount: number) {
    const maxLimit = 500000;
    let remaining = totalAmount;

    const payments: number[] = [];

    while (remaining > 0) {
      if (remaining > maxLimit) {
        payments.push(maxLimit);
        remaining -= maxLimit;
      } else {
        payments.push(remaining);
        remaining = 0;
      }
    }

    console.log('Split Payments:', payments);

    // Start first payment
    this.processSplitPayments(payments, 0);
  }
  processSplitPayments(payments: number[], index: number) {
    // ✅ FINAL STEP
    if (index >= payments.length) {
      alert('All payments completed ✅');

      this.productService
        .placeOrder(this.OrderDetails, this.isSingleOrder)
        .subscribe(
          () => {
            alert('Order Placed Successfully ✅');
            this.router.navigate(['/orderConfirm']);
          },
          (err) => {
            console.log(err);
          },
        );

      return;
    }

    const amount = payments[index];

    this.cartService.createTransaction(amount).subscribe((res: any) => {
      const options = {
        key: res.key,
        amount: res.amount,
        currency: res.currency,
        order_id: res.orderId,

        name: 'My App',
        description: `Payment ${index + 1} of ${payments.length}`,

        handler: (response: any) => {
          console.log('Payment Success:', response);

          // ✅ VERIFY FIRST
          this.cartService.verifyPayment(response).subscribe(
            () => {
              // ✅ THEN NEXT PAYMENT
              this.processSplitPayments(payments, index + 1);
            },
            (err) => {
              console.log(err);
              alert('Payment verification failed ❌');
            },
          );
        },

        modal: {
          ondismiss: () => {
            alert('Payment Cancelled ❌');
          },
        },

        theme: {
          color: '#3399cc',
        },
      };

      const razorpay = new Razorpay(options);
      razorpay.open(); // ✅ MUST BE CALLED
    });
  }
  openTransactionModal(response: any) {
    const options = {
      key: response.key,
      amount: response.amount,
      currency: response.currency,
      order_id: response.orderId,

      name: 'My App',
      description: 'Payment for Order',
      image:
        'https://cdn.pixabay.com/photo/2023/01/22/13/46/swans-7736415_640.jpg',

      handler: (resp: any) => {
        this.processResponse(resp);
      },

      prefill: {
        name: 'User',
        email: 'user@gmail.com',
        contact: '9999999999',
      },

      notes: {
        address: 'Online Shopping',
      },

      theme: {
        color: '#3399cc',
      },
    };

    const razorpay = new Razorpay(options);
    razorpay.open();
  }

  processResponse(resp: any) {
    console.log('Payment Success:', resp);

    this.cartService.verifyPayment(resp).subscribe(
      (res) => {
        console.log('Payment Verified:', res);

        // 🔥 NOW PLACE ORDER
        this.productService
          .placeOrder(this.OrderDetails, this.isSingleOrder)
          .subscribe(
            () => {
              alert('Order Placed Successfully ✅');
              this.router.navigate(['/orderConfirm']);
            },
            (err) => {
              console.log(err);
            },
          );
      },
      (err) => {
        console.log(err);
        alert('Payment Verification Failed ❌');
      },
    );
  }
}
