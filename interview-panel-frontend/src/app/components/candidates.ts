import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatDialogModule } from '@angular/material/dialog';

import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-candidates',
  standalone: true,
  templateUrl: './candidates.html',
  styleUrls: ['./candidates.scss'],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatDialogModule,
    MatChipsModule,      
    MatSelectModule,
    MatTooltipModule,
    MatCheckboxModule,
    MatCardModule,
    MatSnackBarModule
  ]
})

export class CandidatesComponent {
  fb = inject(FormBuilder);
  http = inject(HttpClient);
  snackBar = inject(MatSnackBar);

  candidateForm: FormGroup = this.fb.group({
    id: [''],
    name: ['', Validators.required],
    departmentApplied: ['', Validators.required],
    city: ['', Validators.required],
    age: ['', [Validators.required, Validators.min(18)]],
    highestEducationQualification: ['', Validators.required],
    currentProfession: ['', Validators.required],
    jobLevelApplied: ['', Validators.required],
    technicalTestScore: ['', Validators.required],
    skills: [[], Validators.required],
    yearsOfWorkExperience: ['', Validators.required],
    attemptsGiven: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    workEducationAndSkillDescription: ['', Validators.required]
  });

  allSkills: string[] = ['Java', 'Python', 'Angular', 'NodeJS', 'React', 'SQL', 'C++', 'Go'];

  candidates: any[] = [];
  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'skills', 'departmentApplied', 'city', 'actions'];
  isEdit = false;

  ngOnInit() {
    this.getCandidates();
  }

  getCandidates() {
    this.http.get<any[]>('http://localhost:8000/candidates').subscribe(data => {
      this.candidates = data;
    });
  }

  submitForm() {
    if (this.candidateForm.invalid) return;

    const payload = { ...this.candidateForm.value };

    if (this.isEdit) {
      this.http.put(`http://localhost:8000/candidates/${payload.id}`, payload).subscribe(() => {
        this.snackBar.open('Candidate updated', 'Close', { duration: 2000 });
        this.getCandidates();
        this.resetForm();
      });
    } else {
      this.http.post('http://localhost:8000/candidates', payload).subscribe(() => {
        this.snackBar.open('Candidate added', 'Close', { duration: 2000 });
        this.getCandidates();
        this.resetForm();
      });
    }
  }

  editCandidate(candidate: any) {
    this.isEdit = true;
    this.candidateForm.patchValue(candidate);
  }

  deleteCandidate(id: string) {
    if (confirm('Are you sure you want to delete this candidate?')) {
      this.http.delete(`http://localhost:8000/candidates/${id}`).subscribe(() => {
        this.snackBar.open('Candidate deleted', 'Close', { duration: 2000 });
        this.getCandidates();
      });
    }
  }

  resetForm() {
    this.candidateForm.reset();
    this.isEdit = false;
  }
}
