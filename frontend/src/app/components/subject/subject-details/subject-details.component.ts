import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SubjectService, Subject } from '../../../services/subject.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-subject-details',
  templateUrl: './subject-details.component.html',
  styleUrls: ['./subject-details.component.scss']
})
export class SubjectDetailsComponent implements OnInit {
  subject: Subject | null = null;
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private subjectService: SubjectService,
    private notificationService: NotificationService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadSubjectDetails(+id);
    }
  }

  loadSubjectDetails(id: number): void {
    this.loading = true;
    this.subjectService.getSubjectById(id).subscribe({
      next: (response) => {
        if (response.success && !Array.isArray(response.data)) {
          this.subject = response.data as Subject;
        } else {
          this.notificationService.showError('Subject not found');
          this.router.navigate(['/subjects']);
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading subject:', error);
        this.notificationService.showError('Failed to load subject details');
        this.router.navigate(['/subjects']);
        this.loading = false;
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/subjects']);
  }
}

