import { Routes } from '@angular/router';
import { NotFound } from './components/not-found/not-found';
import { Trendify } from './components/trendify/trendify';
import { Products } from './components/products/products';

export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: Products },
  { path: 'trendify', component: Trendify },
  {
    path: '**',
    loadComponent: () =>
      import('./components/not-found/not-found').then((c) => c.NotFound),
  },
];
