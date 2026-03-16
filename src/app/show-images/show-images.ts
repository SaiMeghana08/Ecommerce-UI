import { Dialog } from '@angular/cdk/dialog';
import { Component, Inject } from '@angular/core';
import { FileHandle } from '../model/FileHandle.model';
import { MatGridList, MatGridTile } from "@angular/material/grid-list";
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatAnchor } from "@angular/material/button";
import {MatButtonModule} from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-show-images',
  imports: [MatGridList, MatGridTile, CommonModule, MatAnchor,MatButtonModule,MatInputModule],
  templateUrl: './show-images.html',
  styleUrl: './show-images.css',
})
export class ShowImages {
  constructor(@Inject(MAT_DIALOG_DATA) public data:any,private dialogRef: MatDialogRef<any>) {
    this.receivedImages();
  }
  searchKey: string = '';
  pageNumber: number = 0;
  receivedImages(){
    console.log(this.data);
  }
  close(){
    this.dialogRef.close();
  }
  
   
}
