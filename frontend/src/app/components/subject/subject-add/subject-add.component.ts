import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SubjectService } from '../../../services/subject.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-subject-add',
  templateUrl: './subject-add.component.html',
  styleUrls: ['./subject-add.component.scss']
})
export class SubjectAddComponent implements OnInit {
  subjectForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private subjectService: SubjectService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.subjectForm = this.fb.group({
      subjectName: ['', [Validators.required, Validators.minLength(2)]],
      description: ['']
    });
  }

  ngOnInit(): void {
  }

  onSubmit(): void {
    if (this.subjectForm.valid) {
      this.loading = true;
      this.subjectService.createSubject(this.subjectForm.value).subscribe({
        next: (response) => {
          if (response.success) {
            this.notificationService.showSuccess('Subject added successfully');
            this.router.navigate(['/subjects']);
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error creating subject:', error);
          const errorMessage = error.error?.message || 'Failed to add subject';
          this.notificationService.showError(errorMessage);
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.subjectForm.controls).forEach(key => {
      const control = this.subjectForm.get(key);
      control?.markAsTouched();
    });
  }

  cancel(): void {
    this.router.navigate(['/subjects']);
  }
}

