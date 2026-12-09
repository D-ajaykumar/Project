import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Dashboard } from './pages/dashboard/dashboard';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { Products } from './pages/products/products';
import { authGuard } from './guards/auth-guard';
import { Login } from './pages/login/login';

export const routes: Routes = [
    {path:'pages/home', component: Home},
    {path: 'pages/about', component: About},
    {path: 'pages/contact', component: Contact},
    {path: 'pages/product', component: Products},
    {path: 'pages/dashboard', component: Dashboard, 
        canActivate: [authGuard],
        loadChildren: () => import('./pages/dashboard/dashboard.routes').then(r => r.DASHBOARD_ROUTES)
    },
    {path: 'pages/login', component: Login},
    {path: '',redirectTo: 'pages/home', pathMatch:'full'},
    {path: '**', component: PageNotFound}
];
