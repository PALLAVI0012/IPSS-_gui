import { Injectable } from '@angular/core';
import { Constitution } from './constitution.model';

@Injectable({
  providedIn: 'root',
})
export class ConstitutionService {
  private constitutions: Constitution[] = [];

  getConstitutions(): Constitution[] {
    return this.constitutions;
  }

  addConstitution(constitution: Constitution): void {
    this.constitutions.push(constitution);
  }

  updateConstitution(updated: Constitution): void {
    const index = this.constitutions.findIndex(c => c.id === updated.id);
    if (index !== -1) {
      this.constitutions[index] = updated;
    }
  }

  deleteConstitution(id: string): void {
    this.constitutions = this.constitutions.filter(c => c.id !== id);
  }
}
