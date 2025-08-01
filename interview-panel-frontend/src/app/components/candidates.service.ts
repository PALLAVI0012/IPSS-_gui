import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Candidate } from './candidate.model';

@Injectable({ providedIn: 'root' })
export class CandidateService {
  private baseUrl = 'http://localhost:8000/api/candidates';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(this.baseUrl);
  }

  create(candidate: Candidate): Observable<Candidate> {
    return this.http.post<Candidate>(this.baseUrl, candidate);
  }

  update(id: string, candidate: Candidate): Observable<Candidate> {
    return this.http.put<Candidate>(`${this.baseUrl}/${id}`, candidate);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  deleteMultiple(ids: string[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/bulk-delete`, { ids });
  }
}
