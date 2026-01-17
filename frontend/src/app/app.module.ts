import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

// Angular Material Modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TrainerListComponent } from './components/trainer/trainer-list/trainer-list.component';
import { TrainerAddComponent } from './components/trainer/trainer-add/trainer-add.component';
import { TrainerDetailsComponent } from './components/trainer/trainer-details/trainer-details.component';
import { SubjectListComponent } from './components/subject/subject-list/subject-list.component';
import { SubjectAddComponent } from './components/subject/subject-add/subject-add.component';
import { SubjectDetailsComponent } from './components/subject/subject-details/subject-details.component';
import { SearchTrainersComponent } from './components/search/search-trainers/search-trainers.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    TrainerListComponent,
    TrainerAddComponent,
    TrainerDetailsComponent,
    SubjectListComponent,
    SubjectAddComponent,
    SubjectDetailsComponent,
    SearchTrainersComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatDialogModule,
    MatSnackBarModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

