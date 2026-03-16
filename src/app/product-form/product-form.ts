import { Component, OnInit, signal } from '@angular/core';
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
import { MatGridListModule } from '@angular/material/grid-list';
import { Drag } from '../Directives/drag';
import { ActivatedRoute } from '@angular/router';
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
    Drag,
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit {
  constructor(
    private productService: ProductService,
    private http: HttpClient,
    private activatedRoute: ActivatedRoute,
  ) {}
  
  ngOnInit() {
    this.Product = this.activatedRoute.snapshot.data['product'];
  }
  Product: Product = {
    productId: null,
    productName: '',
    productDesc: '',
    actualPrice: 0,
    discountPrice: 0,
    category: '',
    productImages: [],
  };
  onSubmit(ProductForm: NgForm) {
    const formValues = ProductForm.value;

    this.Product.productName = formValues.product_name;
    this.Product.productDesc = formValues.product_desc;
    this.Product.actualPrice = formValues.actual_price;
    this.Product.discountPrice = formValues.discount_price;
    this.Product.category = formValues.category;

    console.log(this.Product);

    const formData = this.formdata(this.Product);

    this.productService.createProduct(formData).subscribe(
      (res) => console.log(res),
      (err) => console.log(err),
    );
    ProductForm.reset();
    this.Product.productImages = [];
  }
  formdata(product: Product): FormData {
    const formData = new FormData();
    formData.append(
      'product',
      new Blob([JSON.stringify(product)], {
        type: 'application/json',
      }),
    );
    if (product.productImages.length > 0) {
      product.productImages.forEach((img: FileHandle) => {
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

    this.Product.productImages.push({
      file: file,
      url: URL.createObjectURL(file),
    });
  }
  change(index: number) {
    this.Product.productImages.splice(index, 1);
  }

  onFileDropped(files: FileHandle[]) {
    for (const file of files) {
      this.Product.productImages.push(file);
    }
  }
  
}
