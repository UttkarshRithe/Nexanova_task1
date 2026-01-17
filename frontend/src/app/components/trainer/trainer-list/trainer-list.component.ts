import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TrainerService, Trainer } from '../../../services/trainer.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-trainer-list',
  templateUrl: './trainer-list.component.html',
  styleUrls: ['./trainer-list.component.scss']
})
export class TrainerListComponent implements OnInit {
  trainers: Trainer[] = [];
  displayedColumns: string[] = ['empId', 'name', 'email', 'phone', 'experience_years', 'actions'];
  loading = false;
  searchForm: FormGroup;
  searching = false;

  constructor(
    private trainerService: TrainerService,
    private notificationService: NotificationService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.searchForm = this.fb.group({
      trainerId: ['', [Validators.required, Validators.pattern('^[0-9]+$')]]
    });
  }

  ngOnInit(): void {
    this.loadTrainers();
  }

  loadTrainers(): void {
    this.loading = true;
    this.trainerService.getAllTrainers().subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.trainers = response.data;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading trainers:', error);
        this.notificationService.showError('Failed to load trainers');
        this.loading = false;
      }
    });
  }

  viewDetails(empId: number): void {
    this.router.navigate(['/trainers', empId]);
  }

  deleteTrainer(empId: number, name: string): void {
    if (confirm(`Are you sure you want to delete trainer ${name}?`)) {
      this.trainerService.deleteTrainer(empId).subscribe({
        next: (response) => {
          if (response.success) {
            this.notificationService.showSuccess('Trainer deleted successfully');
            this.loadTrainers();
          }
        },
        error: (error) => {
          console.error('Error deleting trainer:', error);
          this.notificationService.showError('Failed to delete trainer');
        }
      });
    }
  }

  addTrainer(): void {
    this.router.navigate(['/trainers/add']);
  }

  searchByTrainerId(): void {
    if (this.searchForm.valid) {
      const trainerId = this.searchForm.get('trainerId')?.value;
      this.searching = true;
      
      this.trainerService.getTrainerById(+trainerId).subscribe({
        next: (response) => {
          this.searching = false;
          if (response.success && !Array.isArray(response.data)) {
            // Navigate to trainer details page
            this.router.navigate(['/trainers', trainerId]);
          } else {
            this.notificationService.showError('Trainer not found');
          }
        },
        error: (error) => {
          this.searching = false;
          console.error('Error searching trainer:', error);
          if (error.status === 404) {
            this.notificationService.showError('Trainer not found with the given ID');
          } else {
            this.notificationService.showError('Failed to search trainer');
          }
        }
      });
    } else {
      if (this.searchForm.get('trainerId')?.hasError('required')) {
        this.notificationService.showError('Please enter a trainer ID');
      } else if (this.searchForm.get('trainerId')?.hasError('pattern')) {
        this.notificationService.showError('Trainer ID must be a number');
      }
    }
  }

  clearSearch(): void {
    this.searchForm.reset();
  }
}

