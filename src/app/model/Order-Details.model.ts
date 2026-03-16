import { OrderQuantites } from './OrderQuantities.model';

export interface OrderDetails {
  fullName: String;
  fullAddress: String;
  contactNumber: String;
  alternateContactNumber: String;
  orderQuantities: OrderQuantites[];
}
