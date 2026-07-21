import { Routes } from '@angular/router';

import { Inicio } from './pages/inicio/inicio';
import { Acerca } from './pages/acerca/acerca';
import { Contacto} from './pages/contacto/contacto';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'acerca', component: Acerca },
  { path: 'contacto', component: Contacto }
];