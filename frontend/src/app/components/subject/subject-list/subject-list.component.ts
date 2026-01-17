import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SubjectService, Subject } from '../../../services/subject.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-subject-list',
  templateUrl: './subject-list.component.html',
  styleUrls: ['./subject-list.component.scss']
})
export class SubjectListComponent implements OnInit {
  subjects: Subject[] = [];
  displayedColumns: string[] = ['subjectId', 'subjectName', 'description', 'actions'];
  loading = false;

  constructor(
    private subjectService: SubjectService,
    private notificationService: NotificationService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadSubjects();
  }

  loadSubjects(): void {
    this.loading = true;
    this.subjectService.getAllSubjects().subscribe({
      next: (response) => {
        if (response.success && Array.isArray(response.data)) {
          this.subjects = response.data;
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading subjects:', error);
        this.notificationService.showError('Failed to load subjects');
        this.loading = false;
      }
    });
  }

  viewDetails(subjectId: number): void {
    this.router.navigate(['/subjects', subjectId]);
  }

  addSubject(): void {
    this.router.navigate(['/subjects/add']);
  }
}

