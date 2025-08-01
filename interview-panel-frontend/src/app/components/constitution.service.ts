import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Constitution } from './constitution.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ConstitutionService {
  private baseUrl = 'http://127.0.0.1:8000/api/constitutions';

  constructor(private http: HttpClient) {}

  getConstitutions(): Observable<Constitution[]> {
    return this.http.get<Constitution[]>(this.baseUrl);
  }

  addConstitution(constitution: Constitution): Observable<Constitution> {
    return this.http.post<Constitution>(this.baseUrl, constitution);
  }

  updateConstitution(constitution: Constitution): Observable<Constitution> {
    return this.http.put<Constitution>(`${this.baseUrl}/${constitution.id}`, constitution);
  }

  deleteConstitution(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
