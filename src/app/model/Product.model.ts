import { FileHandle } from "./FileHandle.model";

export interface Product {
    product_name: string;
    product_desc: string;
    actual_price: number;
    discount_price: number;
    category: string;
    image:FileHandle[],
}