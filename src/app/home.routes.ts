import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Iphone } from './components/about/components/mobile/iphone/iphone';
import { Tablet } from './components/about/components/tablet/tablet';

export const HomeRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/about/about').then((m) => m.About),
  },
  {
    path: 'iphone',
    loadComponent: () =>
      import('./components/about/components/mobile/iphone//iphone').then((m) => m.Iphone),
  },
  {
    path: 'tablet',
    loadComponent: () =>
      import('./components/about/components/tablet/tablet').then((m) => m.Tablet),
  },
];
