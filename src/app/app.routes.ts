import { Routes } from '@angular/router';
import { Header } from './header/header';
import { Admin } from './admin/admin';
import { User } from './user/user';
import { Login } from './login/login';
import { Home } from './home/home';
import { authGuard } from './Auth/auth-guard';
import { NotFound } from './not-found/not-found';
import { ProductForm } from './product-form/product-form';
import { ProdTable } from './prod-table/prod-table';
import { ProductResolve } from '../Services/product-resolve';
import { ViewDetailsMore } from './view-details-more/view-details-more';
import { PlaceOrder } from './place-order/place-order';
import { OrderResolve } from './order-resolve';
import { OrderConfirm } from './order-confirm/order-confirm';
import { CreateAccount } from './create-account/create-account';
import { CartDetails } from './cart-details/cart-details';
import { OrdersList } from './orders-list/orders-list';
import { OrdersListAdmin } from './orders-list-admin/orders-list-admin';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'admin',component:Admin,canActivate:[authGuard],data:{roles:['Admin']}},
    {path:'user',component:User,canActivate:[authGuard],data:{roles:['User']}},
    {path:'login',component:Login},
    {path:'NotFound',component:NotFound},
    {path:'ProductForm',component:ProductForm,canActivate:[authGuard],data:{roles:['Admin']},resolve:{product:ProductResolve}},
    {path:'AllProds',component:ProdTable,canActivate:[authGuard],data:{roles:['Admin']}},
    {path:'viewDetails',component:ViewDetailsMore,resolve:{product:ProductResolve}},
    {path:'placeOrder',component:PlaceOrder,canActivate:[authGuard],data:{roles:['User']},resolve:{productDetails:OrderResolve}},
    {path:'orderConfirm',component:OrderConfirm,canActivate:[authGuard],data:{roles:['User']}},
    {path:'createAccount',component:CreateAccount},
    {path:'cart',component:CartDetails},
    {path:'orders',component:OrdersList,canActivate:[authGuard],data:{roles:['User']}},
    {path:'AllOrders',component:OrdersListAdmin,canActivate:[authGuard],data:{roles:['Admin']}},
    {path:'**',redirectTo:'NotFound', pathMatch:'full'}
];
