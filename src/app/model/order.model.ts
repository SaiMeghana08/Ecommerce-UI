import { User } from '../user/user';
import {Product} from './Product.model'
export interface MyOrderDetails{
    OrderId:number;
    orderFullName:string;
    orderFullAddress:string;
    orderContactNumber:string;
    orderAlternateNumber:string;
    orderStatus:string;
    orderAmount:string;
    product:Product;
    user:any;
}