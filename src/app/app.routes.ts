import { Routes } from '@angular/router';
import {Dashboard} from './dashboard/dashboard' ;
import { Services } from './services/services';
import { Home } from './home/home';

export const routes: Routes = [
  { path: 'dashboard', 
    component: Dashboard },
  { path: 'services', 
    component: Services },
  { path: '', 
    component: Home },

];
