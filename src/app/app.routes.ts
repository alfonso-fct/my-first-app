import { Routes } from '@angular/router';
import { Dashboard } from './components/pages/dashboard/dashboard';
import { Login } from './components/auth/login/login';

export const routes: Routes = [
    {path: 'login', component:Login},
    {path: '', redirectTo: '/inicio', pathMatch:'full'}

];
