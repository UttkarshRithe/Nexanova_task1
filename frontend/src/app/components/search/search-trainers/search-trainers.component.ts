import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TrainerService, Trainer } from '../../../services/trainer.service';
import { SubjectService, Subject } from '../../../services/subject.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-search-trainers',
  templateUrl: './search-trainers.component.html',
  styleUrls: ['./search-trainers.component.scss']
})
export class SearchTrainersComponent implements OnInit {
  searchForm: FormGroup;
  subjects: Subject[] = [];
  trainers: Trainer[] = [];
  loading = false;
  searched = false;

  constructor(
    private fb: FormBuilder,
    private trainerService: TrainerService,
    private subjectService: SubjectService,
    private notificationService: NotificationService
  ) {
    this.searchForm = this.fb.group({
      subject: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects(): void {
    this.subjectService.getAllSubjects().subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.subjects = response.data;
        }
      },
      error: (error) => {
        console.error('Error loading subjects:', error);
      }
    });
  }

  onSearch(): void {
    if (this.searchForm.valid) {
      this.loading = true;
      this.searched = true;
      const subjectName = this.searchForm.get('subject')?.value;

      this.trainerService.getTrainersBySubject(subjectName).subscribe({
        next: (response) => {
          if (response.success && Array.isArray(response.data)) {
            this.trainers = response.data;
            if (this.trainers.length === 0) {
              this.notificationService.showInfo('No trainers found for this subject');
            }
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Error searching trainers:', error);
          this.notificationService.showError('Failed to search trainers');
          this.loading = false;
        }
      });
    }
  }

  clearSearch(): void {
    this.searchForm.reset();
    this.trainers = [];
    this.searched = false;
  }
}

