import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TrainerListComponent } from './components/trainer/trainer-list/trainer-list.component';
import { TrainerAddComponent } from './components/trainer/trainer-add/trainer-add.component';
import { TrainerDetailsComponent } from './components/trainer/trainer-details/trainer-details.component';
import { SubjectListComponent } from './components/subject/subject-list/subject-list.component';
import { SubjectAddComponent } from './components/subject/subject-add/subject-add.component';
import { SubjectDetailsComponent } from './components/subject/subject-details/subject-details.component';
import { SearchTrainersComponent } from './components/search/search-trainers/search-trainers.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'trainers', component: TrainerListComponent },
  { path: 'trainers/add', component: TrainerAddComponent },
  { path: 'trainers/:id', component: TrainerDetailsComponent },
  { path: 'subjects', component: SubjectListComponent },
  { path: 'subjects/add', component: SubjectAddComponent },
  { path: 'subjects/:id', component: SubjectDetailsComponent },
  { path: 'search', component: SearchTrainersComponent },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

