import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Servicios } from './pages/servicios/servicios';
import { Vehiculos } from './pages/vehiculos/vehiculos';
import { Contacto } from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'servicios', component: Servicios },
  { path: 'vehiculos', component: Vehiculos },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: '' }
];