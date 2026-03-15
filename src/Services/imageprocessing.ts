import { Injectable } from '@angular/core';
import { FileHandle } from '../app/model/FileHandle.model';
import { Product } from '../app/model/Product.model';

@Injectable({
  providedIn: 'root',
})
export class Imageprocessing {
  public createImages(product: Product) {
    console.log(product);
    if (!product.productImages) {
    product.productImages = [];
    return product;
  }
    const productImages: any[] = product.productImages;

    const productImagesToFileHandle: FileHandle[] = [];

    for (let i = 0; i < productImages.length; i++) {

      const imageFileData = productImages[i];

      const imageBlob = this.dataURItoBlob(
        imageFileData.imageBytes,
        imageFileData.type
      );

      const imageFile = new File(
        [imageBlob],
        imageFileData.name,
        { type: imageFileData.type }
      );

      const finalFileHandle: FileHandle = {
        file: imageFile,
        url: window.URL.createObjectURL(imageFile)
      };

      productImagesToFileHandle.push(finalFileHandle);
    }

    product.productImages = productImagesToFileHandle;

    return product;
  }

  public dataURItoBlob(imageBytes: string, imageType: string) {

    const byteString = window.atob(imageBytes);

    const arrayBuffer = new ArrayBuffer(byteString.length);

    const int8Array = new Uint8Array(arrayBuffer);

    for (let i = 0; i < byteString.length; i++) {
      int8Array[i] = byteString.charCodeAt(i);
    }

    const blob = new Blob([int8Array], { type: imageType });

    return blob;
  }
}
