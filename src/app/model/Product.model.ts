import { FileHandle } from "./FileHandle.model";

export interface Product {
    productId: number | null
    productName: string;
    productDesc: string;
    actualPrice: number;
    discountPrice: number;
    category: string;
    productImages:FileHandle[],
}