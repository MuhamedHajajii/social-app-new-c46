import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { NotfoundPage } from './components/notfound-page/notfound-page';
import { Mobile } from './components/about/components/mobile/mobile';
import { Tablet } from './components/about/components/tablet/tablet';
import { Laptop } from './components/about/components/laptop/laptop';
import { canDeactivatedGuard } from './components/guards/can-deactivated-guard';
import { Iphone } from './components/about/components/mobile/iphone/iphone';
import { Android } from './components/about/components/mobile/android/android';
import { HomeRoutes } from './home.routes';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home').then((m) => m.Home),
    title: 'Fresh Cart - Home',
    loadChildren: () => import('./home.routes').then((m) => m.HomeRoutes),
  },
  {
    path: 'about',
    component: About,
    title: 'Fresh Cart - About',
    children: [
      {
        path: 'mobile',
        component: Mobile,
        children: [
          {
            path: 'iphone',
            component: Iphone,
          },
          {
            path: 'android',
            component: Android,
          },
        ],
      },
      {
        path: 'tablet',
        component: Tablet,
      },
      {
        path: 'laptop',
        component: Laptop,
      },
    ],
  },

  {
    path: 'test',
    pathMatch: 'prefix',
    redirectTo: 'contact',
  },

  {
    path: 'contact',
    canDeactivate: [canDeactivatedGuard],
    component: Contact,
    title: 'Fresh Cart - Home',
  },
  {
    path: 'not-found',
    component: NotfoundPage,
  },
  {
    path: '**',
    redirectTo: 'not-found',
  },
];
