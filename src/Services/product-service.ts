import { Injectable } from '@angular/core';
import { Product } from '../app/model/Product.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderDetails } from '../app/model/Order-Details.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  URL = 'http://localhost:9090';
  constructor(private Http: HttpClient) {}
  createProduct(formData: FormData) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.Http.post(`${this.URL}/createProduct`, formData, { headers });
  }
  getAllProds(): any {
    return this.Http.get(`${this.URL}/getProd`);
  }
  deleteProd(id: number): any {
    return this.Http.delete(`${this.URL}/delete/${id}`);
  }
  getProdById(id: number): any {
    return this.Http.get<Product>(`${this.URL}/product/${id}`);
  }
  placeOrder(OrderDetails: OrderDetails) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.Http.post(`${this.URL}/placeOrder`, OrderDetails, { headers });
  }
  getProductDetails(singleOrder: boolean, productId: number) {
    return this.Http.get<Product[]>(
      `http://localhost:9090/getProdDetails/${singleOrder}/${productId}`,
    );
  }
  registerUser(registerData:any){
    return this.Http.post(`${this.URL}`+"/registerUser",registerData);
  }
}
