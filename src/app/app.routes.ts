import { Routes } from '@angular/router';
import { ProductDetailsComponent } from './product-details-component/product-details-component';
import { CatalogComponent } from './catalog/catalog';
import { CartComponent } from './cart/cart';
import { Signin } from './components/sign-in/sign-in';

export const routes: Routes = [
  { path: '', component: CatalogComponent },                
  { path: 'product-details/:id', component: ProductDetailsComponent  }, 
  { path: 'cart', component: CartComponent },
  { path: 'sign-in', component: Signin },                 
  { path: '**', redirectTo: '' }                             
];



