import { Routes } from '@angular/router';
import { ProductDetails } from './product-details/product-details';
import { Menu } from './menu/menu';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'menu',
    pathMatch: 'full'
  },

  {
    path: 'menu',
    component: Menu
  },

  {
    path: 'product',
    component: ProductDetails
  }

];
