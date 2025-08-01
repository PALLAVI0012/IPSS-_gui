import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Configuration } from './configuration.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ConfigurationService {
  private apiUrl = 'http://localhost:8000/api/configurations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Configuration[]> {
    return this.http.get<Configuration[]>(this.apiUrl);
  }

  getById(id: string): Observable<Configuration> {
    return this.http.get<Configuration>(`${this.apiUrl}/${id}`);
  }

  addConfiguration(config: Configuration): Observable<Configuration> {
    return this.http.post<Configuration>(this.apiUrl, config);
  }

  updateConfiguration(id: string, config: Partial<Configuration>): Observable<Configuration> {
    return this.http.put<Configuration>(`${this.apiUrl}/${id}`, config);
  }

  deleteConfiguration(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
