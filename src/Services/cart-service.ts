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
  getAllOrders(): Observable<MyOrderDetails[]> {
    return this.Http.get<MyOrderDetails[]>(`${this.URL}/getAllOrders`);
  }
  updateStatus(orderId:number) {
     const token = localStorage.getItem('token');

  const headers = {
    Authorization: `Bearer ${token}`,
  };
    return this.Http.patch(`${this.URL}/updateOrderStatus/${orderId}`, {},{headers});
  }
}
