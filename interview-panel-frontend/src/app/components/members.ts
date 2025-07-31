import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { Member } from './members.model';
import { MembersService } from './members.service';

@Component({
  selector: 'app-members',
  templateUrl: './members.html',
  styleUrls: ['./members.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatIconModule,
    MatTableModule
  ]
})
export class MembersComponent implements OnInit {
  members: Member[] = [];
  filteredMembers: Member[] = [];
  selectedMembers: Set<string> = new Set();
  memberForm!: FormGroup;
  isEdit = false;
  currentEditingEmpId: string | null = null;

  searchQuery = '';
  departmentFilter = '';
  designationFilter = '';

  constructor(private fb: FormBuilder, private membersService: MembersService) {}

  ngOnInit(): void {
    this.memberForm = this.fb.group({
      empId: ['', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      experience: [0, [Validators.required, Validators.min(0)]],
      department: ['', Validators.required],
      designation: ['', Validators.required],
      qualification: ['', Validators.required],
      skills: ['', Validators.required]
    });

    this.refreshMembers();
  }

  refreshMembers(): void {
    this.membersService.getMembers().subscribe(data => {
      this.members = data;
      this.applyFilter();
    });
  }

  applyFilter(): void {
    const query = this.searchQuery.toLowerCase();
    this.filteredMembers = this.members.filter(member =>
      (member.name.toLowerCase().includes(query) ||
       member.skills.join(', ').toLowerCase().includes(query)) &&
      (!this.departmentFilter || member.department === this.departmentFilter) &&
      (!this.designationFilter || member.designation === this.designationFilter)
    );
  }

  onSubmit(): void {
    const formValue = this.memberForm.value;
    const memberData: Member = {
      ...formValue,
      skills: formValue.skills.split(',').map((s: string) => s.trim())
    };

    if (this.isEdit && this.currentEditingEmpId) {
      this.membersService.updateMember(this.currentEditingEmpId, memberData).subscribe(() => {
        this.refreshMembers();
        this.resetForm();
      });
    } else {
      this.membersService.addMember(memberData).subscribe(() => {
        this.refreshMembers();
        this.resetForm();
      });
    }
  }

  editMember(member: Member): void {
    this.memberForm.patchValue({
      ...member,
      skills: member.skills.join(', ')
    });
    this.isEdit = true;
    this.currentEditingEmpId = member.empId;
  }

  deleteMember(empId: string): void {
    this.membersService.deleteMember(empId).subscribe(() => {
      this.refreshMembers();
    });
  }

  resetForm(): void {
    this.memberForm.reset();
    this.isEdit = false;
    this.currentEditingEmpId = null;
  }

  toggleSelect(empId: string): void {
    this.selectedMembers.has(empId) ? this.selectedMembers.delete(empId) : this.selectedMembers.add(empId);
  }

  // ML: Later I will fetch matched candidates for this member from ML API
}
