import { Injectable } from '@angular/core';
import { Product } from '../app/model/Product.model';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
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
  getAllProds(pageSize:number,pageIndex:number,keyword:string): any {
      const params = new HttpParams()
    .set('page', pageIndex.toString())
    .set('size', pageSize.toString())
    .set('searchKey',keyword)
  return this.Http.get<any>('http://localhost:9090/getProd', { params });
    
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
