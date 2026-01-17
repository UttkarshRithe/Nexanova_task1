import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Trainer } from './trainer.service';

export interface Subject {
  subjectId: number;
  subjectName: string;
  description?: string;
  created_at?: string;
  updated_at?: string;
  trainers?: Trainer[];
}

export interface SubjectResponse {
  success: boolean;
  data: Subject | Subject[];
  count?: number;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SubjectService {
  private apiUrl = `${environment.apiUrl}/subject`;

  constructor(private http: HttpClient) { }

  getAllSubjects(): Observable<SubjectResponse> {
    return this.http.get<SubjectResponse>(this.apiUrl);
  }

  getSubjectById(id: number): Observable<SubjectResponse> {
    return this.http.get<SubjectResponse>(`${this.apiUrl}/${id}`);
  }

  createSubject(subject: Partial<Subject>): Observable<SubjectResponse> {
    return this.http.post<SubjectResponse>(this.apiUrl, subject);
  }
}

