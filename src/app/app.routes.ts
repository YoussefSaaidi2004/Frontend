import { Routes } from '@angular/router';
import { ConferenceDetail } from './pages/conference-detail/conference-detail';
import { Home } from './pages/home/home';
import { ListConference } from './pages/list-conference/list-conference';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'list', component: ListConference },
  { path: 'conferences/:id', component: ConferenceDetail },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
