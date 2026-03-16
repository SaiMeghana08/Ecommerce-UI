import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../Services/product-service';
import { Product } from '../model/Product.model';
import { Imageprocessing } from '../../Services/imageprocessing';
import { map } from 'rxjs';
import {MatGridListModule} from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { MatAnchor } from "@angular/material/button";
import {MatButtonModule} from '@angular/material/button';
import { Router } from '@angular/router';
import { PageEvent } from '@angular/material/paginator';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-home',
  imports: [MatGridListModule, CommonModule, MatAnchor,MatPaginatorModule,MatInputModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  

productDetails: Product[] = [];
  constructor(
    private productService: ProductService,
    private image: Imageprocessing,
    private router:Router
  ) {
    
  }
  totalProducts = 0;

  pageSize = 8;
  pageIndex = 0;

  ngOnInit(): void {
      this.getAllProds();
  }
  getAllProds() {
  this.productService.getAllProds(this.pageSize,this.pageIndex,this.searchKey)
  .subscribe(
    (res:any)=>{
      this.productDetails = res.content.map((product:any)=>
        this.image.createImages(product)
      );
      this.totalProducts = res.totalElements;
    }
  )
}
  viewPath(id:any){
    this.router.navigate(['/viewDetails'],{queryParams:{id:id}});
  }
  pageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.getAllProds();
  }
   searchKey: string = '';
  search(searchKey: string) {
    this.searchKey = searchKey;
    this.pageIndex = 0;
    this.getAllProds();
  }
}
