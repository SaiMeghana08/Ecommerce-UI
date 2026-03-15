import { FileHandle } from "./FileHandle.model";

export interface Product {
    product_id: number | null;
    product_name: string;
    product_desc: string;
    actual_price: number;
    discount_price: number;
    category: string;
    productImages:FileHandle[],
}