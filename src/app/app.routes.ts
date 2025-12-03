import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Details } from './details/details';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'details/:id', component: Details },
    { path: '', redirectTo: '/home', pathMatch: 'full' }
];
