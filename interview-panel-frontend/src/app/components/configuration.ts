import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms'; // ✅ Add this import

@Component({
  selector: 'app-configuration',
  standalone: true,
  templateUrl: './configuration.html',
  styleUrl: './configuration.scss',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule, // ✅ Add this to enable ngModel
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatCheckboxModule,
    MatIconModule
  ]
})
export class ConfigurationComponent implements OnInit {
  configForm!: FormGroup;
  isEdit = false;
  searchQuery = '';
  moduleFilter = '';
  selectedIds = new Set<string>();

  configurations: any[] = [];
  filteredConfigurations: any[] = [];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.configForm = this.fb.group({
      id: [''],
      settingName: [''],
      value: [''],
      description: [''],
      module: ['']
    });
    this.loadConfigurations();
  }

  loadConfigurations() {
    // Placeholder for loading logic or ML API
    this.filteredConfigurations = [...this.configurations];
  }

  applyFilters() {
    this.filteredConfigurations = this.configurations.filter(config =>
      config.settingName.toLowerCase().includes(this.searchQuery.toLowerCase()) &&
      config.module.toLowerCase().includes(this.moduleFilter.toLowerCase())
    );
  }

  onSubmit() {
    const config = this.configForm.value;
    if (this.isEdit) {
      const index = this.configurations.findIndex(c => c.id === config.id);
      if (index !== -1) {
        this.configurations[index] = config;
      }
    } else {
      this.configurations.push(config);
    }
    this.resetForm();
    this.applyFilters();
  }

  editConfiguration(config: any) {
    this.configForm.setValue({ ...config });
    this.isEdit = true;
  }

  deleteConfiguration(id: string) {
    this.configurations = this.configurations.filter(c => c.id !== id);
    this.selectedIds.delete(id);
    this.applyFilters();
  }

  toggleSelect(id: string) {
    if (this.selectedIds.has(id)) {
      this.selectedIds.delete(id);
    } else {
      this.selectedIds.add(id);
    }
  }

  resetForm() {
    this.configForm.reset();
    this.isEdit = false;
  }
}
