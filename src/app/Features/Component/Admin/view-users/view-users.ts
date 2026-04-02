import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { UserServices } from '../../../../Services/User/user-services';

@Component({
  selector: 'app-view-users',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './view-users.html',
  styleUrls: ['./view-users.css']
})
export class ViewUsers implements OnInit {
  users: any[] = [];
  loading = false;

  loggedInUserId = 0;
  role = '';

  isStudent = false;
  isAdmin = false;
  isStaff = false;

  showViewModal = false;
  showEditModal = false;
  selectedUser: any = null;

  editForm: FormGroup;

  constructor(
    private userService: UserServices,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      id: [0],
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [''],
      roleId: [0, Validators.required],
      fullname: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      department: ['', Validators.required],
      year: [0, Validators.required]
    });
  }

  ngOnInit(): void {
  const roleId = Number(localStorage.getItem('roleId') || 0);
  this.role = (localStorage.getItem('role') || '').toLowerCase();
  this.loggedInUserId = Number(localStorage.getItem('userId') || 0);

  console.log('roleId from localStorage:', roleId);
  console.log('role from localStorage:', this.role);
  console.log('loggedInUserId from localStorage:', this.loggedInUserId);

  this.isAdmin = roleId === 1 || this.role === 'admin';
  this.isStaff = roleId === 2 || this.role === 'staff';
  this.isStudent = roleId === 3 || this.role === 'student';

  console.log('isAdmin:', this.isAdmin);
  console.log('isStaff:', this.isStaff);
  console.log('isStudent:', this.isStudent);

  this.loadUsers();
}

  loadUsers(): void {
  this.loading = true;

  this.userService.getAllUsers()
    .pipe(finalize(() => this.loading = false))
    .subscribe({
      next: (res) => {
        console.log('Users from backend:', res);

        const allUsers = Array.isArray(res) ? res : [];

        if (this.isAdmin) {
          this.users = allUsers;
        }
        else if (this.isStaff) {
          this.users = allUsers.filter((x: any) =>
            Number(x.roleId) === 3 || Number(x.id) === this.loggedInUserId
          );
        }
        else if (this.isStudent) {
          this.users = allUsers.filter((x: any) =>
            Number(x.id) === this.loggedInUserId
          );
        }
        else {
          this.users = [];
        }

        console.log('Users shown in UI:', this.users);
      },
      error: (err) => {
        console.error('Error while fetching users:', err);
        alert('Failed to load users');
      }
    });
}

  viewUser(user: any): void {
    this.closeModalOnly();
    this.selectedUser = { ...user };
    this.showViewModal = true;
  }

  editUser(user: any): void {
    if (this.isStudent && user.id !== this.loggedInUserId) {
    alert('You can edit only your own profile');
    return;
  }

  this.closeModalOnly();
  this.selectedUser = { ...user };

  this.editForm.patchValue({
    id: user.id,
    userName: user.userName || '',
    email: user.email || '',
    password: '',
    roleId: user.roleId || 0,
    fullname: user.fullname || '',
    dob: this.formatDateForInput(user.dob),
    gender: user.gender || '',
    phone: user.phone || '',
    address: user.address || '',
    department: user.department || '',
    year: user.year || 0
  });

  this.showEditModal = true;

  }

  updateUser(): void {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      alert('Please fill all required fields');
      return;
    }

    const formValue = this.editForm.value;
    let safeRoleId = Number(formValue.roleId);

if (this.isStudent) {
  safeRoleId = this.selectedUser?.roleId || 3;
}

    const payload = {
  id: Number(formValue.id),
  userName: formValue.userName,
  email: formValue.email,
  password: formValue.password?.trim() ? formValue.password : '123456',
  roleId: safeRoleId,
  fullname: formValue.fullname,
  dob: formValue.dob,
  gender: formValue.gender,
  phone: formValue.phone,
  address: formValue.address,
  department: formValue.department,
  year: Number(formValue.year)
};

    this.loading = true;

    this.userService.updateUser(payload)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: () => {
  const index = this.users.findIndex(x => x.id === payload.id);

  if (index !== -1) {
    this.users[index] = {
      ...this.users[index],
      ...payload
    };
    this.users = [...this.users];
  }

  if (this.selectedUser?.id === payload.id) {
    this.selectedUser = {
      ...this.selectedUser,
      ...payload
    };
  }

  this.closeModal();
  alert('User updated successfully');
},
        error: (err) => {
          console.error('Update failed', err);
          console.error('Error body:', err.error);
          alert(JSON.stringify(err.error?.errors || err.error || 'Update failed'));
        }
      });
  }

  deleteUser(id: number): void {
    const confirmDelete = confirm('Are you sure you want to delete this user?');
    if (!confirmDelete) return;

    this.loading = true;

    this.userService.deleteUser(id)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: () => {
          this.users = this.users.filter(user => user.id !== id);

          if (this.selectedUser?.id === id) {
            this.closeModal();
          }

          alert('User deleted successfully');
        },
        error: (err) => {
          console.error('Delete failed', err);
          alert('Delete failed');
        }
      });
  }

  closeModal(): void {
    this.showViewModal = false;
    this.showEditModal = false;
    this.selectedUser = null;

    this.editForm.reset({
      id: 0,
      userName: '',
      email: '',
      password: '',
      roleId: 0,
      fullname: '',
      dob: '',
      gender: '',
      phone: '',
      address: '',
      department: '',
      year: 0
    });
  }

  closeModalOnly(): void {
    this.showViewModal = false;
    this.showEditModal = false;
  }

  trackByUserId(index: number, user: any): number {
    return user.id;
  }

  private formatDateForInput(date: any): string {
  if (!date) return '';

  const value = String(date);

  // already correct format
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  // handle datetime format like 2026-03-29T00:00:00
  if (value.includes('T')) {
    return value.split('T')[0];
  }

  const d = new Date(value);
  if (isNaN(d.getTime())) return '';

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

  get f() {
    return this.editForm.controls;
  }
}