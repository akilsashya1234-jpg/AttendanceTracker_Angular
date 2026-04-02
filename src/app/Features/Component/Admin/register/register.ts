// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
// import { ToastrService } from 'ngx-toastr';
// import { RouterLink } from '@angular/router';
// import { RoleServices } from '../../../../Services/Role/role-services';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './register.html',
//   styleUrl: './register.css'
// })
// export class Register implements OnInit {
//   registerForm;
//   roles: any[] = [];
//   showRolesPopup: boolean = false;
//   isEditMode: boolean = false;
//   selectedRoleId: number = 0;

//   constructor(
//     private fb: FormBuilder,
//     private toastr: ToastrService,
//     private roleService: RoleServices
//   ) {
//     this.registerForm = this.fb.group({
//       roleName: ['', Validators.required],
//       description: ['', Validators.required]
//     });
//   }

//   ngOnInit(): void {
//     this.loadRoles();
//   }

//   loadRoles() {
//     this.roleService.getAllRoles().subscribe({
//       next: (res: any) => {
//         this.roles = res;
//         console.log('Roles loaded:', this.roles);
//       },
//       error: (err) => {
//         console.error('Error loading roles', err);
//         this.toastr.error('Failed to load roles');
//       }
//     });
//   }

//   register() {
//     if (this.registerForm.invalid) {
//       this.registerForm.markAllAsTouched();
//       this.toastr.warning('Please fill all fields');
//       return;
//     }

//     if (this.isEditMode) {
//       const updatePayload = {
//         roleID: this.selectedRoleId,
//         roleName: this.registerForm.value.roleName,
//         description: this.registerForm.value.description
//       };

//       this.roleService.updateRole(updatePayload).subscribe({
//         next: (res: string) => {
//           this.toastr.success(res || 'Role updated successfully');
//           this.resetForm();
//           this.loadRoles(); // refresh table automatically
//           this.showRolesPopup = false;
//         },
//         error: (err) => {
//           console.error('UPDATE ROLE ERROR:', err);
//           this.toastr.error('Role update failed');
//         }
//       });
//     } else {
//       const payload = {
//         roleName: this.registerForm.value.roleName,
//         description: this.registerForm.value.description
//       };

//       this.roleService.createRole(payload).subscribe({
//         next: (res: string) => {
//           this.toastr.success(res || 'Role added successfully');
//           this.resetForm();
//           this.loadRoles(); // refresh table automatically
//           this.showRolesPopup = false;
//         },
//         error: (err) => {
//           console.error('CREATE ROLE ERROR:', err);
//           this.toastr.error('Role creation failed');
//         }
//       });
//     }
//   }

//   openRolesPopup() {
//     this.loadRoles();
//     this.showRolesPopup = true;
//   }

//   closeRolesPopup() {
//     this.showRolesPopup = false;
//   }

//   editRole(role: any) {
//     this.isEditMode = true;
//     this.selectedRoleId = role.roleID;

//     this.registerForm.patchValue({
//       roleName: role.roleName,
//       description: role.description
//     });

//     this.closeRolesPopup();
//   }

//   deleteRole(id: number) {
//     if (!confirm('Are you sure you want to delete this role?')) {
//       return;
//     }

//     this.roleService.deleteRole(id).subscribe({
//       next: (res: string) => {
//         this.toastr.success(res || 'Role deleted successfully');
//         this.loadRoles(); // refresh automatically without page refresh
//       },
//       error: (err) => {
//         console.error('DELETE ROLE ERROR:', err);
//         this.toastr.error('Role delete failed');
//       }
//     });
//   }

//   resetForm() {
//     this.registerForm.reset();
//     this.isEditMode = false;
//     this.selectedRoleId = 0;
//   }
// }


import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { RoleServices } from '../../../../Services/Role/role-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register implements OnInit {
  registerForm;
  roles: any[] = [];
  showRolesPopup: boolean = false;
  isEditMode: boolean = false;
  selectedRoleId: number = 0;

  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService,
    private roleService: RoleServices
  ) {
    this.registerForm = this.fb.group({
      roleName: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles() {
    this.roleService.getAllRoles().subscribe({
      next: (res: any) => {
        this.roles = res;
        console.log('Roles loaded:', this.roles);
      },
      error: (err) => {
        console.error('Error loading roles', err);
        this.toastr.error('Failed to load roles');
      }
    });
  }

  register() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.toastr.warning('Please fill all fields');
      return;
    }

    if (this.isEditMode) {
      const updatePayload = {
        roleID: this.selectedRoleId,
        roleName: this.registerForm.value.roleName,
        description: this.registerForm.value.description
      };

      this.roleService.updateRole(updatePayload).subscribe({
        next: (res: string) => {
          this.toastr.success(res || 'Role updated successfully');
          this.resetForm();
          this.loadRoles(); // refresh roles automatically
          this.showRolesPopup = false;
        },
        error: (err) => {
          console.error('UPDATE ROLE ERROR:', err);
          this.toastr.error('Role update failed');
        }
      });
    } else {
      const payload = {
        roleName: this.registerForm.value.roleName,
        description: this.registerForm.value.description
      };

      this.roleService.createRole(payload).subscribe({
        next: (res: string) => {
          this.toastr.success(res || 'Role added successfully');
          this.resetForm();
          this.loadRoles(); // refresh roles automatically
          this.showRolesPopup = false;
        },
        error: (err) => {
          console.error('CREATE ROLE ERROR:', err);
          this.toastr.error('Role creation failed');
        }
      });
    }
  }

  openRolesPopup() {
    this.loadRoles();
    this.showRolesPopup = true;
  }

  closeRolesPopup() {
    this.showRolesPopup = false;
  }

  editRole(role: any) {
    this.isEditMode = true;
    this.selectedRoleId = role.roleID;

    this.registerForm.patchValue({
      roleName: role.roleName,
      description: role.description
    });

    this.closeRolesPopup();
  }

  deleteRole(id: number) {
    if (!confirm('Are you sure you want to delete this role?')) {
      return;
    }

    this.roleService.deleteRole(id).subscribe({
      next: (res: string) => {
        this.toastr.success(res || 'Role deleted successfully');
        this.loadRoles(); // refresh roles automatically
      },
      error: (err) => {
        console.error('DELETE ROLE ERROR:', err);
        this.toastr.error('Role delete failed');
      }
    });
  }

  resetForm() {
    this.registerForm.reset();
    this.isEditMode = false;
    this.selectedRoleId = 0;
  }
}