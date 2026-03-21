import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
   URL = 'http://localhost:9090';
  constructor(private Http: HttpClient) {}
  addtocart(productId:number){
    return this.Http.post(`${this.URL}/addtoCart/`+productId,{});
  }
  getCartDetails(){
    return this.Http.get(`${this.URL}/getCartDetails`);
  }
}
