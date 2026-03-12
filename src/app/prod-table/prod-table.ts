import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ProductService } from '../../Services/product-service';
import { Product } from '../model/Product.model';
import { MatButtonModule } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import {MatDialogModule} from '@angular/material/dialog';
import { ImageProcessing } from '../image-processing/image-processing';
@Component({
  selector: 'app-prod-table',
  imports: [MatTableModule, MatButtonModule, MatIcon,MatDialogModule],
  templateUrl: './prod-table.html',
  styleUrl: './prod-table.css',
})
export class ProdTable implements OnInit{
  products: Product[] = [];
  constructor(private productService: ProductService) {}
  ngOnInit() {
    this.getAllProds();
  }
  displayedColumns: string[] = ['Id', 'Name','description','actual_price','discount_price','category','edit','delete'];
  getAllProds() {
    this.productService.getAllProds().subscribe(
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
}
