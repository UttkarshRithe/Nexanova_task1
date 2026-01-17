import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Trainer {
  empId: number;
  name: string;
  email: string;
  phone?: string;
  experience_years: number;
  topics?: string; // Topics taught by trainer for a specific subject
  created_at?: string;
  updated_at?: string;
}

export interface TrainerResponse {
  success: boolean;
  data: Trainer | Trainer[];
  count?: number;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private apiUrl = `${environment.apiUrl}/trainer`;

  constructor(private http: HttpClient) { }

  getAllTrainers(): Observable<TrainerResponse> {
    return this.http.get<TrainerResponse>(this.apiUrl);
  }

  getTrainerById(id: number): Observable<TrainerResponse> {
    return this.http.get<TrainerResponse>(`${this.apiUrl}/${id}`);
  }

  createTrainer(trainer: Partial<Trainer>): Observable<TrainerResponse> {
    return this.http.post<TrainerResponse>(this.apiUrl, trainer);
  }

  deleteTrainer(empId: number): Observable<TrainerResponse> {
    return this.http.delete<TrainerResponse>(`${this.apiUrl}?empId=${empId}`);
  }

  getTrainersBySubject(subject: string): Observable<TrainerResponse> {
    return this.http.get<TrainerResponse>(`${this.apiUrl}/${subject}/topic`);
  }
}

