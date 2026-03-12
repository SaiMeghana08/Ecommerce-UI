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
import { NgFor } from '@angular/common';
import { FileHandle } from '../model/FileHandle.model';
import {MatGridListModule} from '@angular/material/grid-list';
import { Drag } from "../Directives/drag";
@Component({
  selector: 'app-product-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
    NgFor,
    MatGridListModule,
    Drag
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
    image: [],
  };
  onSubmit(ProductForm: NgForm) {
    const formValues = ProductForm.value;

    this.Product.product_name = formValues.product_name;
    this.Product.product_desc = formValues.product_desc;
    this.Product.actual_price = formValues.actual_price;
    this.Product.discount_price = formValues.discount_price;
    this.Product.category = formValues.category;

    console.log(this.Product);

    const formData = this.formdata(this.Product);

    this.productService.createProduct(formData).subscribe(
      (res) => console.log(res),
      (err) => console.log(err),
    );
    ProductForm.resetForm();
  }
  formdata(product: Product): FormData {
    const formData = new FormData();
    formData.append(
      'product',
      new Blob([JSON.stringify(product)], {
        type: 'application/json',
      }),
    );
    if (product.image.length > 0) {
      product.image.forEach((img: FileHandle) => {
        formData.append('Image', img.file, img.file.name);
      });
    } else {
      console.log('No images selected');
    }

    return formData;
  }

  fileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      console.log('Selected file:', file);
    }

    this.Product.image.push({
      file: file,
      url: URL.createObjectURL(file),
    });
  }
  change(index: number) {
    this.Product.image.splice(index, 1);
  }

  onFileDropped(files: FileHandle[]) {

  for (const file of files) {
    this.Product.image.push(file);
  }

}
}
