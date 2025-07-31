import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Member } from './members.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MembersService {
  private apiUrl = 'http://localhost:8000/api/members';

  constructor(private http: HttpClient) {}

  getMembers(): Observable<Member[]> {
    return this.http.get<Member[]>(this.apiUrl);
  }

  addMember(member: Member): Observable<Member> {
    return this.http.post<Member>(this.apiUrl, member);
  }

  updateMember(empId: string, member: Member): Observable<Member> {
    return this.http.put<Member>(`${this.apiUrl}/${empId}`, member);
  }

  deleteMember(empId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${empId}`);
  }
}
