import { Injectable } from '@angular/core';
import { Product } from '../app/model/Product.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  URL='http://localhost:9090';
  constructor(private Http: HttpClient) {}
  createProduct(product: Product) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.Http.post(`${this.URL}/createProduct`, product, { headers });
  }
}
