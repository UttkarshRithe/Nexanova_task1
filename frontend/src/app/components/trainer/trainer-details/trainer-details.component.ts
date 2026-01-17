import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TrainerService, Trainer } from '../../../services/trainer.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-trainer-details',
  templateUrl: './trainer-details.component.html',
  styleUrls: ['./trainer-details.component.scss']
})
export class TrainerDetailsComponent implements OnInit {
  trainer: Trainer | null = null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainerService: TrainerService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTrainerDetails(+id);
    }
  }

  loadTrainerDetails(id: number): void {
    this.loading = true;
    this.trainerService.getTrainerById(id).subscribe({
      next: (response) => {
        if (response.success && !Array.isArray(response.data)) {
          this.trainer = response.data as Trainer;
        } else {
          this.notificationService.showError('Trainer not found');
          this.router.navigate(['/trainers']);
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading trainer:', error);
        this.notificationService.showError('Failed to load trainer details');
        this.router.navigate(['/trainers']);
        this.loading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/trainers']);
  }
}

