import { Routes } from '@angular/router';
import {Pets} from './components/pets/pets';
import {AlertCreate} from './components/alert-create/alert-create';

export const routes: Routes = [
  {
    path: 'pets',
    component: Pets,
    title: 'Pets'
  },
  {
    path: 'add-alert',
    component: AlertCreate,
    title: 'Create Alert'
  }
];
