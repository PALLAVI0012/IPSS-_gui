import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { ConfigurationService } from './configuration.service';
import { Configuration } from './configuration.model';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.html',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatTableModule,
    MatInputModule,
    MatIconModule, 
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule
  ]
})
export class ConfigurationComponent {
  form: FormGroup;
  configurations: Configuration[] = [];
  displayedColumns: string[] = ['id', 'setting_name', 'value', 'description', 'module', 'actions'];
  editId: string | null = null;

  constructor(private fb: FormBuilder, private configService: ConfigurationService) {
    this.form = this.fb.group({
      id: ['', Validators.required],
      setting_name: ['', Validators.required],
      value: ['', Validators.required],
      description: ['', Validators.required],
      module: ['', Validators.required]
    });

    this.loadConfigurations();
  }

  loadConfigurations() {
    this.configService.getAll().subscribe(data => this.configurations = data);
  }

  onSubmit() {
    if (this.form.invalid) return;

    const config = this.form.value;

    if (this.editId) {
      this.configService.updateConfiguration(this.editId, config).subscribe(() => {
        this.loadConfigurations();
        this.cancelEdit();
      });
    } else {
      this.configService.addConfiguration(config).subscribe(() => {
        this.loadConfigurations();
        this.form.reset();
      });
    }
  }

  editConfiguration(config: Configuration) {
    this.form.patchValue(config);
    this.editId = config.id;
  }

  cancelEdit() {
    this.form.reset();
    this.editId = null;
  }

  deleteConfiguration(id: string) {
    this.configService.deleteConfiguration(id).subscribe(() => this.loadConfigurations());
  }
}
