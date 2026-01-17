import { Component, OnInit } from '@angular/core';
import { TrainerService } from '../../services/trainer.service';
import { SubjectService } from '../../services/subject.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalTrainers = 0;
  totalSubjects = 0;
  loading = true;

  constructor(
    private trainerService: TrainerService,
    private subjectService: SubjectService
  ) { }

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.loading = true;
    
    this.trainerService.getAllTrainers().subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.totalTrainers = response.data.length;
        }
        this.checkLoadingComplete();
      },
      error: (error) => {
        console.error('Error loading trainers:', error);
        this.checkLoadingComplete();
      }
    });

    this.subjectService.getAllSubjects().subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.totalSubjects = response.data.length;
        }
        this.checkLoadingComplete();
      },
      error: (error) => {
        console.error('Error loading subjects:', error);
        this.checkLoadingComplete();
      }
    });
  }

  private checkLoadingComplete(): void {
    // Simple check - in production, use a more robust approach
    setTimeout(() => {
      this.loading = false;
    }, 500);
  }
}

