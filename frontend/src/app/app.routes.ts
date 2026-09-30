import { Routes } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { ItemListComponent } from './components/item-list/item-list.component';
import { ItemFormComponent } from './components/item-form/item-form.component';
import { ClientListComponent } from './components/client-list/client-list.component';
import { ClientFormComponent } from './components/client-form/client-form.component';

export const routes: Routes = [
  { path: '', component: UserListComponent },
  { path: 'novo', component: UserFormComponent },
  { path: 'editar/:id', component: UserFormComponent },
  { path: 'itens', component: ItemListComponent },
  { path: 'itens/novo', component: ItemFormComponent },
  { path: 'itens/editar/:id', component: ItemFormComponent },
  { path: 'clientes', component: ClientListComponent },
  { path: 'clientes/novo', component: ClientFormComponent },
  { path: 'clientes/editar/:id', component: ClientFormComponent }
];