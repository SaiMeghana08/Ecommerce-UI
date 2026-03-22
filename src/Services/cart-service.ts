import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MyOrderDetails } from '../app/model/order.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  URL = 'http://localhost:9090';
  constructor(private Http: HttpClient) {}
  addtocart(productId: number) {
    return this.Http.post(`${this.URL}/addtoCart/` + productId, {});
  }
  getCartDetails() {
    return this.Http.get(`${this.URL}/getCartDetails`);
  }
  deleteCartItem(cartId: number) {
    return this.Http.delete(`${this.URL}/deleteCart/${cartId}`);
  }
  getOrderDetails(): Observable<MyOrderDetails[]> {
    return this.Http.get<MyOrderDetails[]>(`${this.URL}/getOrderDetails`);
  }
  getAllOrders(status: string): Observable<MyOrderDetails[]> {
    return this.Http.get<MyOrderDetails[]>(
      `${this.URL}/getAllOrders/${status}`,
    );
  }
  updateStatus(orderId: number) {
    const token = localStorage.getItem('token');

    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.Http.patch(
      `${this.URL}/updateOrderStatus/${orderId}`,
      {},
      { headers },
    );
  }

  createTransaction(amount: number) {
    const token = localStorage.getItem('token');

    const headers = {
      Authorization: `Bearer ${token}`,
    };
    return this.Http.post(
      `${this.URL}/create?amount=${amount}`,
      {},
      { headers },
    );
  }
  verifyPayment(data: any) {
    const token = localStorage.getItem('token');

    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
    return this.Http.post(
      `${this.URL}/verify`,
      {
        razorpay_order_id: data.razorpay_order_id,
        razorpay_payment_id: data.razorpay_payment_id,
        razorpay_signature: data.razorpay_signature,
      },
      { headers, responseType: 'text' }, // 🔥 IMPORTANT);
    );
  }
}
