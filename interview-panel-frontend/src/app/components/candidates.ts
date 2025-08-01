import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CandidateService } from './candidates.service';
import { Candidate } from './candidate.model';
import { MatCheckboxChange } from '@angular/material/checkbox';

@Component({
  selector: 'app-candidates',
  standalone: true,
  templateUrl: './candidates.html',
  styleUrls: ['./candidates.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatIconModule,
    MatTableModule,
    MatTooltipModule
  ],
})
export class CandidatesComponent implements OnInit {
  candidateForm!: FormGroup;
  candidates: Candidate[] = [];
  filteredCandidates: Candidate[] = [];
  displayedColumns = ['select', 'id','name', 'email', 'phone', 'city', 'actions'];
  searchText: string = '';
  selectedIds = new Set<string>();
  isAllSelected = false;
  editingId: string | null = null;

  constructor(private fb: FormBuilder, private candidateService: CandidateService) {}

  ngOnInit() {
    this.initForm();
    this.loadCandidates();
  }

  initForm() {
    this.candidateForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      city: ['', Validators.required],
      age: [null, [Validators.required, Validators.min(18)]],
      departmentApplied: ['', Validators.required],
      highestEducationQualification: ['', Validators.required],
      currentProfession: ['', Validators.required],
      jobLevelApplied: ['', Validators.required],
      technicalTestScore: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      skills: [''],
      yearsOfWorkExperience: [null, Validators.required],
      attemptsGiven: [null, Validators.required],
      workEducationAndSkillDescription: [''],
    });
  }

  loadCandidates() {
    this.candidateService.getAll().subscribe((data) => {
      this.candidates = data;
      this.filteredCandidates = data;
      this.selectedIds.clear();
      this.isAllSelected = false;
    });
  }

  applyFilter() {
    const filter = this.searchText.trim().toLowerCase();
    this.filteredCandidates = this.candidates.filter(
      (c) =>
        c.name.toLowerCase().includes(filter) ||
        c.email.toLowerCase().includes(filter) ||
        c.phone.toLowerCase().includes(filter)
    );
    this.updateSelectAllState();
  }

  toggleSelect(id: string) {
    if (this.selectedIds.has(id)) {
      this.selectedIds.delete(id);
    } else {
      this.selectedIds.add(id);
    }
    this.updateSelectAllState();
  }

  toggleSelectAll(event: MatCheckboxChange) {
    const checked = event.checked;
    this.selectedIds.clear();
    if (checked) {
      this.filteredCandidates.forEach((c) => this.selectedIds.add(c.id!));
    }
    this.isAllSelected = checked;
  }

  updateSelectAllState() {
    this.isAllSelected =
      this.filteredCandidates.length > 0 &&
      this.filteredCandidates.every((c) => this.selectedIds.has(c.id!));
  }

  onSubmit() {
    if (this.candidateForm.invalid) return;

    const formValue = {
      ...this.candidateForm.value,
      skills: this.candidateForm.value.skills
        ? this.candidateForm.value.skills.split(',').map((s: string) => s.trim())
        : [],
    };

    if (this.editingId) {
      this.candidateService.update(this.editingId, formValue).subscribe((updated) => {
        const idx = this.candidates.findIndex((c) => c.id === this.editingId);
        if (idx !== -1) this.candidates[idx] = updated;
        this.cancelEdit();
        this.loadCandidates(); 
      });
    } else {
      this.candidateService.create(formValue).subscribe((created) => {
        this.candidates.push(created);
        this.applyFilter();
        this.candidateForm.reset();
        this.editingId = null;
      });
    }
  }

  edit(candidate: Candidate) {
    this.editingId = candidate.id!;
    const skillsStr = candidate.skills ? candidate.skills.join(', ') : '';
    this.candidateForm.patchValue({ ...candidate, skills: skillsStr });
  }

  cancelEdit() {
    this.editingId = null;
    this.candidateForm.reset();
  }

  delete(id: string) {
    this.candidateService.delete(id).subscribe(() => {
      this.candidates = this.candidates.filter((c) => c.id !== id);
      this.applyFilter();
      this.selectedIds.delete(id);
      this.updateSelectAllState();
      if (this.editingId === id) {
        this.cancelEdit();
      }
    });
  }

  deleteSelected() {
    const idsToDelete = Array.from(this.selectedIds);
    this.candidateService.deleteMultiple(idsToDelete).subscribe(() => {
      this.candidates = this.candidates.filter((c) => !this.selectedIds.has(c.id!));
      this.applyFilter();
      this.selectedIds.clear();
      this.isAllSelected = false;
      if (this.editingId && !this.candidates.find((c) => c.id === this.editingId)) {
        this.cancelEdit();
      }
    });
  }
}
