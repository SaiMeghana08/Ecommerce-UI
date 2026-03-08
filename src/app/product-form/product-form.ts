import { Component, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, NgForm } from '@angular/forms';
import { F } from '@angular/cdk/keycodes';
import { ProductService } from '../../Services/product-service';
import { Product } from '../model/Product.model';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-product-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  constructor(
    private productService: ProductService,
    private http: HttpClient,
  ) {}
  Product: Product = {
    product_name: '',
    product_desc: '',
    actual_price: 0,
    discount_price: 0,
    category: '',
  };
  onSubmit(ProductForm: NgForm) {
    this.Product = ProductForm.value;
    console.log(this.Product);
    const token = localStorage.getItem('token');

    this.http
      .post('http://localhost:9090/createProduct', ProductForm.value, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .subscribe({
        next: (res) => console.log(res),
        error: (err) => console.log(err),
      });
  }
}
