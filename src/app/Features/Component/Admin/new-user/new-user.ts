// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { AuthService } from '../../../../Services/Auth/auth-service';

// @Component({
//   selector: 'app-new-user',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './new-user.html',
//   styleUrl: './new-user.css',
// })
// // export class NewUser {
// //   registerForm: FormGroup;

// //   constructor(
// //     private fb: FormBuilder,
// //     private authService: AuthService
// //   ) {
// //     this.registerForm = this.fb.group({
// //       userName: ['', Validators.required],
// //       email: ['', [Validators.required, Validators.email]],
// //       password: ['', Validators.required],
// //       roleId: [0, Validators.required],
// //       fullname: ['', Validators.required],
// //       dob: ['', Validators.required],
// //       gender: ['', Validators.required],
// //       phone: ['', Validators.required],
// //       address: ['', Validators.required],
// //       department: ['', Validators.required],
// //       year: [0, Validators.required]
// //     });
// //   }

// //   onSubmit() {
// //     if (this.registerForm.invalid) {
// //       this.registerForm.markAllAsTouched();
// //       return;
// //     }

// //     const formValue = this.registerForm.value;

// //     const payload = {
// //       userName: formValue.userName,
// //       email: formValue.email,
// //       password: formValue.password,
// //       roleId: Number(formValue.roleId),
// //       fullname: formValue.fullname,
// //       dob: new Date(formValue.dob).toISOString(),
// //       gender: formValue.gender,
// //       phone: formValue.phone,
// //       address: formValue.address,
// //       department: formValue.department,
// //       year: Number(formValue.year)
// //     };

// //     this.authService.register(payload).subscribe({
// //       next: (res) => {
// //         console.log(res);
// //         alert('Registered Successfully');
// //         this.registerForm.reset();
// //       },
// //       error: (err) => {
// //         console.error(err);
// //         alert('Registration failed');
// //       }
// //     });
// //   }}
// export class NewUser implements OnInit {
//   registerForm: FormGroup;
//   isAdmin = false;
//   isStaff = false;

//   roleOptions = [
//     { id: 2, name: 'Staff' },
//     { id: 3, name: 'Student' }
//   ];

//   constructor(
//     private fb: FormBuilder,
//     private authService: AuthService
//   ) {
//     this.registerForm = this.fb.group({
//       userName: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', Validators.required],
//       roleId: [0, Validators.required],
//       fullname: ['', Validators.required],
//       dob: ['', Validators.required],
//       gender: ['', Validators.required],
//       phone: ['', Validators.required],
//       address: ['', Validators.required],
//       department: ['', Validators.required],
//       year: [0, Validators.required]
//     });
//   }

//   ngOnInit(): void {
//     this.isAdmin = this.authService.isAdmin();
//     this.isStaff = this.authService.isStaff();

//     if (this.isStaff) {
//       // staff can create only student
//       this.roleOptions = [{ id: 3, name: 'Student' }];
//       this.registerForm.patchValue({ roleId: 3 });
//     }
//   }

//   onSubmit() {
//     if (this.registerForm.invalid) {
//       this.registerForm.markAllAsTouched();
//       return;
//     }

//     const formValue = this.registerForm.value;

//     let finalRoleId = Number(formValue.roleId);

//     // extra protection
//     if (this.isStaff) {
//       finalRoleId = 3;
//     }

//     const payload = {
//       userName: formValue.userName,
//       email: formValue.email,
//       password: formValue.password,
//       roleId: finalRoleId,
//       fullname: formValue.fullname,
//       dob: new Date(formValue.dob).toISOString(),
//       gender: formValue.gender,
//       phone: formValue.phone,
//       address: formValue.address,
//       department: formValue.department,
//       year: Number(formValue.year)
//     };

//     this.authService.register(payload).subscribe({
//       next: (res) => {
//         console.log(res);
//         alert('Registered Successfully');
//         this.registerForm.reset();

//         if (this.isStaff) {
//           this.registerForm.patchValue({ roleId: 3 });
//         }
//       },
//       error: (err) => {
//         console.error(err);
//         alert('Registration failed');
//       }
//     });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../Services/Auth/auth-service';
import { RoleServices } from '../../../../Services/Role/role-services';

@Component({
  selector: 'app-new-user',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './new-user.html',
  styleUrl: './new-user.css',
})
export class NewUser implements OnInit {

  registerForm: FormGroup;

  isAdmin = false;
  isStaff = false;

  roles: any[] = [];   // ✅ IMPORTANT (fix error)

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private roleService: RoleServices   // ✅ inject
  ) {
    this.registerForm = this.fb.group({
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      roleId: ['', Validators.required],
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
    this.isAdmin = this.authService.isAdmin();
    this.isStaff = this.authService.isStaff();

    this.loadRoles();
  }

  // ✅ Load roles from backend
  loadRoles(): void {
    this.roleService.getAllRoles().subscribe({
      next: (res: any) => {
        console.log('Roles:', res);

        // staff → only student
        if (this.isStaff) {
          this.roles = res.filter((r: any) => r.roleID === 3);
          this.registerForm.patchValue({ roleId: 3 });
        } else {
          this.roles = res;
        }
      },
      error: (err) => {
        console.log('Error loading roles:', err);
      }
    });
  }

  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const formValue = this.registerForm.value;

    let finalRoleId = Number(formValue.roleId);

    // staff restriction
    if (this.isStaff) {
      finalRoleId = 3;
    }

    const payload = {
      userName: formValue.userName,
      email: formValue.email,
      password: formValue.password,
      roleId: finalRoleId,
      fullname: formValue.fullname,
      dob: new Date(formValue.dob).toISOString(),
      gender: formValue.gender,
      phone: formValue.phone,
      address: formValue.address,
      department: formValue.department,
      year: Number(formValue.year)
    };

    this.authService.register(payload).subscribe({
      next: (res) => {
        console.log(res);
        alert('Registered Successfully');
        this.registerForm.reset();

        if (this.isStaff) {
          this.registerForm.patchValue({ roleId: 3 });
        }
      },
      error: (err) => {
        console.error(err);
        alert('Registration failed');
      }
    });
  }
}