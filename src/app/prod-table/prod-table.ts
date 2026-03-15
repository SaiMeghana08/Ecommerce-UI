import { Component, inject, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ProductService } from '../../Services/product-service';
import { Product } from '../model/Product.model';
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import {MatDialog, MatDialogModule} from '@angular/material/dialog';
import { map } from 'rxjs';
import { ShowImages } from '../show-images/show-images';
import { Imageprocessing } from '../../Services/imageprocessing';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-prod-table',
  imports: [MatTableModule, MatButtonModule, MatIcon,MatDialogModule],
  templateUrl: './prod-table.html',
  styleUrl: './prod-table.css',
})
export class ProdTable implements OnInit{
  dialog = inject(MatDialog);
  products: Product[] = [];
  constructor(private productService: ProductService,private image: Imageprocessing,private router:Router) {}
  ngOnInit() {
    this.getAllProds();
  }
  displayedColumns: string[] = ['Id', 'Name','description','actual_price','discount_price','category','Actions'];
  getAllProds() {
    this.productService.getAllProds().
    pipe(
      map((products: Product[]) => {
        return products.map(product => this.image.createImages(product));
      })
    ).
    subscribe(
      (response: any) => {
        this.products = response;
        console.log(this.products);
        console.log(response);
      },
      (err: any) => {
        console.error('Error fetching products:', err);
      }
    );
  }
  delete(id:number){
    this.productService.deleteProd(id).subscribe(
      (response: any) => {
        console.log('Product deleted successfully');
        this.getAllProds();
      },
      (err: any) => {
        console.error('Error deleting product:', err);
      }
    );
  }
  // openDialog(id:number){
  //   const dialogRef = this.dialog.open(ImageProcessing, {
  //     width: '400px',
  //     data: { id: id }
  //   });
  showImage(product:Product) {
    const dialogRef = this.dialog.open(ShowImages, {
      width: '600px',
      height: '600px',
      data: { image: product.productImages }
    });
  }
  updateDetails(id:number){
    console.log("Update details for product with ID:", id);
    // Implement the logic to update product details here
    this.router.navigate(['ProductForm'], { queryParams: { id: id } });
  }
}
