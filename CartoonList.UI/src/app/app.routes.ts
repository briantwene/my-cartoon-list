import { Routes } from '@angular/router';
import { CataloguePage } from './pages/catalogue-page/catalogue-page';
import { CartoonDetailsPage } from './pages/cartoon-details-page/cartoon-details-page';
import { MyListPage } from './pages/my-list-page/my-list-page';
import { StatsPage } from './pages/stats-page/stats-page';

export const routes: Routes = [
  { path: '', component: CataloguePage },
  { path: 'cartoons/:id', component: CartoonDetailsPage },
  { path: 'my-list', component: MyListPage },
  { path: 'stats', component: StatsPage },
];
