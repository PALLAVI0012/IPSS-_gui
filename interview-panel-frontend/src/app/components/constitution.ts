import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { Constitution } from './constitution.model';
import { ConstitutionService } from './constitution.service';

@Component({
  selector: 'app-constitution',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatCheckboxModule,
    MatIconModule
  ],
  templateUrl: './constitution.html',
  styleUrls: ['./constitution.scss']
})
export class ConstitutionComponent implements OnInit {
  constitutions: Constitution[] = [];
  filteredConstitutions: Constitution[] = [];
  selectedIds: Set<string> = new Set();
  constitutionForm: FormGroup;
  searchQuery = '';
  applicableToFilter = '';
  isEdit = false;
  editingId: string | null = null;

  constructor(private fb: FormBuilder, private service: ConstitutionService) {
    this.constitutionForm = this.fb.group({
      id: ['', Validators.required],
      ruleName: ['', Validators.required],
      description: ['', Validators.required],
      applicableTo: ['', Validators.required],
      weight: ['', [Validators.required, Validators.min(1), Validators.max(100)]]
    });
  }

  ngOnInit(): void {
    this.loadConstitutions();
  }

  loadConstitutions(): void {
    this.service.getConstitutions().subscribe(data => {
      this.constitutions = data;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredConstitutions = this.constitutions.filter(c =>
      c.ruleName.toLowerCase().includes(this.searchQuery.toLowerCase()) &&
      (this.applicableToFilter ? c.applicableTo.toLowerCase().includes(this.applicableToFilter.toLowerCase()) : true)
    );
  }

  toggleSelect(id: string): void {
    this.selectedIds.has(id) ? this.selectedIds.delete(id) : this.selectedIds.add(id);
  }

  onSubmit(): void {
    const constitution = this.constitutionForm.value as Constitution;

    if (this.isEdit && this.editingId) {
      this.service.updateConstitution({ ...constitution, id: this.editingId }).subscribe(() => {
        this.loadConstitutions();
        this.resetForm();
      });
    } else {
      this.service.addConstitution(constitution).subscribe(() => {
        this.loadConstitutions();
        this.resetForm();
      });
    }
  }

  editConstitution(c: Constitution): void {
    this.isEdit = true;
    this.editingId = c.id;
    this.constitutionForm.patchValue(c);
  }

  deleteConstitution(id: string): void {
    this.service.deleteConstitution(id).subscribe(() => {
      this.loadConstitutions();
    });
  }

  resetForm(): void {
    this.constitutionForm.reset();
    this.isEdit = false;
    this.editingId = null;
  }

  //  ML integration 
}
