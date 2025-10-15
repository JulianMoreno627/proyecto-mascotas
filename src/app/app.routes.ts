import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProductsComponent } from './components/products/products.component';
import { NewsComponent } from './components/news/news.component';
import { PetInfoComponent } from './components/pet-info/pet-info.component';
import { TrackerComponent } from './components/tracker/tracker.component';
import { CartComponent } from './components/cart/cart.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'news', component: NewsComponent },
  { path: 'pet-info', component: PetInfoComponent },
  { path: 'tracker', component: TrackerComponent },
  { 
    path: 'cart', 
    component: CartComponent,
    title: 'Carrito | JulianPets'
  },
  { path: '**', redirectTo: '' }
];