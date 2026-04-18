import { Routes } from '@angular/router';
import { SearchComponent } from './search/search.component';
import { ProlistComponent } from './prolist/prolist.component';

export const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  { path: 'search', component: SearchComponent },
  { path: 'list', component: ProlistComponent }
];