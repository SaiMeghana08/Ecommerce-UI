import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { ProductService } from '../../Services/product-service';
import {MatTableModule} from '@angular/material/table';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatAnchor } from "@angular/material/button";
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
@Component({
  selector: 'app-create-account',
  imports: [MatFormField, CommonModule, MatLabel, FormsModule, MatTableModule, MatFormField, MatAnchor,MatInputModule],
  templateUrl: './create-account.html',
  styleUrl: './create-account.css',
})
export class CreateAccount {
  constructor(private productService:ProductService,private router:Router){}
  onSubmit(ngForm:NgForm){
    this.productService.registerUser(ngForm.value).subscribe(
      (res)=>{
        console.log(res);
        this.router.navigate(['/login']);
      },
      (err)=>{
        console.log(err);
      }
    )
  }
}
