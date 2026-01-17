import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TrainerService } from '../../../services/trainer.service';
import { SubjectService, Subject } from '../../../services/subject.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-trainer-add',
  templateUrl: './trainer-add.component.html',
  styleUrls: ['./trainer-add.component.scss']
})
export class TrainerAddComponent implements OnInit {
  trainerForm: FormGroup;
  loading = false;
  subjects: Subject[] = [];
  loadingSubjects = false;

  constructor(
    private fb: FormBuilder,
    private trainerService: TrainerService,
    private subjectService: SubjectService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.trainerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      experience_years: [0, [Validators.required, Validators.min(0)]],
      subjects: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects(): void {
    this.loadingSubjects = true;
    this.subjectService.getAllSubjects().subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.subjects = response.data;
        }
        this.loadingSubjects = false;
      },
      error: (error) => {
        console.error('Error loading subjects:', error);
        this.notificationService.showError('Failed to load subjects');
        this.loadingSubjects = false;
      }
    });
  }

  get subjectsFormArray(): FormArray {
    return this.trainerForm.get('subjects') as FormArray;
  }

  addSubject(): void {
    const subjectForm = this.fb.group({
      subjectId: ['', Validators.required],
      topics: ['']
    });
    this.subjectsFormArray.push(subjectForm);
  }

  removeSubject(index: number): void {
    this.subjectsFormArray.removeAt(index);
  }

  onSubmit(): void {
    if (this.trainerForm.valid) {
      this.loading = true;
      
      // Prepare form data
      const formValue = { ...this.trainerForm.value };
      
      // Filter out empty subject selections and format subjects array
      if (formValue.subjects && formValue.subjects.length > 0) {
        formValue.subjects = formValue.subjects
          .filter((s: any) => {
            const hasSubjectId = s.subjectId !== null && s.subjectId !== undefined && s.subjectId !== '';
            if (!hasSubjectId) {
              console.log('⚠️ Filtering out subject with invalid ID:', s);
            }
            return hasSubjectId;
          })
          .map((s: any) => {
            const subjectId = parseInt(s.subjectId, 10);
            if (isNaN(subjectId) || subjectId <= 0) {
              console.error('❌ Invalid subjectId after parsing:', s.subjectId, '->', subjectId);
              return null;
            }
            return {
              subjectId: subjectId,
              topics: s.topics?.trim() || null
            };
          })
          .filter((s: any) => s !== null); // Remove any null entries from invalid parsing
      } else {
        formValue.subjects = [];
      }

      console.log('📤 Sending trainer data:', JSON.stringify(formValue, null, 2));
      console.log('📤 Subjects array:', formValue.subjects);

      this.trainerService.createTrainer(formValue).subscribe({
        next: (response) => {
          if (response.success) {
            this.notificationService.showSuccess('Trainer added successfully');
            this.router.navigate(['/trainers']);
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error creating trainer:', error);
          const errorMessage = error.error?.message || 'Failed to add trainer';
          this.notificationService.showError(errorMessage);
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.trainerForm.controls).forEach(key => {
      const control = this.trainerForm.get(key);
      control?.markAsTouched();
    });
  }

  cancel(): void {
    this.router.navigate(['/trainers']);
  }

  getErrorMessage(fieldName: string): string {
    const control = this.trainerForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} is required`;
    }
    if (control?.hasError('email')) {
      return 'Invalid email format';
    }
    if (control?.hasError('minlength')) {
      return `${fieldName} must be at least ${control.errors?.['minlength'].requiredLength} characters`;
    }
    if (control?.hasError('min')) {
      return `${fieldName} must be 0 or greater`;
    }
    return '';
  }
}

