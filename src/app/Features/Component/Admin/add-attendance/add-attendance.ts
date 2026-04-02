// // import { Component } from '@angular/core';
// // import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// // import { AttendanceServices } from '../../../../Services/Attendance/attendance-services';
// // import { ToastrService } from 'ngx-toastr';
// // import { CommonModule } from '@angular/common';
// // import { ActivatedRoute, Router } from '@angular/router';

// // @Component({
// //   selector: 'app-add-attendance',
// //   imports: [CommonModule, ReactiveFormsModule],
// //   templateUrl: './add-attendance.html',
// //   styleUrl: './add-attendance.css',
// // })
// // export class AddAttendance {
// //   attendanceForm!: FormGroup;
// //   isEditMode: boolean = false;
// //   statusList: string[] = ['Present', 'Absent', 'Leave'];

// //   constructor(
// //     private fb: FormBuilder,
// //     private attendanceService: AttendanceServices,
// //     private toastr: ToastrService,
// //     private route: ActivatedRoute,
// //     private router: Router
// //   ) {}

// //   ngOnInit(): void {
// //     this.createForm();

// //     this.route.queryParams.subscribe(params => {
// //       const id = params['id'];

// //       if (id) {
// //         this.isEditMode = true;
// //         this.getAttendanceById(id);
// //       }
// //     });
// //   }

// // //   createForm(): void {
// // //     const loggedInUserId = Number(localStorage.getItem('userId'));

// // //   this.attendanceForm = this.fb.group({
// // //     attendanceId: [0],
// // //     userId: ['', Validators.required],
// // //     recordedBy: [loggedInUserId, Validators.required],
// // //     date: ['', Validators.required],
// // //     status: ['', Validators.required],
// // //     course: ['', Validators.required]
// // //   });
// // // }
// // createForm(): void {
// //   const storedUserId = localStorage.getItem('userId');
// //   const loggedInUserId = storedUserId ? Number(storedUserId) : null;

// //   this.attendanceForm = this.fb.group({
// //     attendanceId: [0],
// //     userId: ['', Validators.required],
// //     recordedBy: [loggedInUserId, Validators.required],
// //     date: ['', Validators.required],
// //     status: ['', Validators.required],
// //     course: ['', Validators.required]
// //   });

// //   if (!loggedInUserId) {
// //     this.toastr.error('Logged in user id not found. Please login again.');
// //     this.router.navigate(['/login']);
// //   }
// // }

// //   getAttendanceById(id: number): void {
// //     this.attendanceService.getAttendanceById(id).subscribe({
// //       next: (res: any) => {
// //         this.attendanceForm.patchValue({
// //           attendanceId: res.attendanceId,
// //           userId: res.userId,
// //           recordedBy: res.recordedBy,
// //           date: res.date ? res.date.split('T')[0] : '',
// //           status: res.status,
// //           course: res.course
// //         });
// //       },
// //       error: (err) => {
// //         console.log('Get attendance by id error:', err);
// //         this.toastr.error('Failed to load attendance details');
// //       }
// //     });
// //   }

  

// //   saveAttendance(): void {
// //     if (this.attendanceForm.invalid) {
// //       this.attendanceForm.markAllAsTouched();
// //       this.toastr.warning('Please fill all fields');
// //       return;
// //     }

// //     const recordedByValue = this.attendanceForm.get('recordedBy')?.value;

// //   if (!recordedByValue || recordedByValue <= 0) {
// //     this.toastr.error('RecordedBy user id is invalid. Please login again.');
// //     return;
// //   }

// //     const formValue = this.attendanceForm.value;

// //     if (this.isEditMode) {
// //       this.attendanceService.updateAttendance(formValue).subscribe({
// //     next: () => {
// //       this.toastr.success('Attendance updated successfully');
// //       this.resetForm();
// //       this.router.navigate(['/admin/view-attendance']);
// //     },
// //     error: (err) => {
// //       console.log('Update error:', err);
// //       this.toastr.error('Failed to update attendance');
// //     }
// //   });
// // }
// //     else {
// //       this.attendanceService.createAttendance(formValue).subscribe({
// //         next: () => {
// //           this.toastr.success('Attendance created successfully');
// //           this.resetForm();
// //         },
// //         error: (err) => {
// //           console.log('Create error:', err);
// //           this.toastr.error('Failed to create attendance');
// //         }
// //       });
// //     }
// //   }

// //   resetForm(): void {
// //     this.attendanceForm.reset();
// //     this.isEditMode = false;

// //     this.attendanceForm.patchValue({
// //       attendanceId: 0
// //     });
// //   }
// // }

// import { Component } from '@angular/core';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { AttendanceServices } from '../../../../Services/Attendance/attendance-services';
// import { ToastrService } from 'ngx-toastr';
// import { CommonModule } from '@angular/common';
// import { ActivatedRoute, Router, RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-add-attendance',
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './add-attendance.html',
//   styleUrl: './add-attendance.css',
// })
// export class AddAttendance {
//   attendanceForm!: FormGroup;
//   isEditMode: boolean = false;
//   statusList: string[] = ['Present', 'Absent', 'Leave'];

//   role: string = '';
//   roleId: number = 0;
//   loggedInUserId: number = 0;

//   constructor(
//     private fb: FormBuilder,
//     private attendanceService: AttendanceServices,
//     private toastr: ToastrService,
//     private route: ActivatedRoute,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     // this.createForm();

//     // this.route.queryParams.subscribe(params => {
//     //   const id = params['id'];

//     //   if (id) {
//     //     this.isEditMode = true;
//     //     this.getAttendanceById(id);
//     //   }
//     // });
//     this.role = (localStorage.getItem('role') || '').toLowerCase();
//     this.roleId = Number(localStorage.getItem('roleId') || 0);
//     this.loggedInUserId = Number(localStorage.getItem('userId') || 0);

//     this.createForm();
//   }

//   createForm(): void {
//   const storedUserId = localStorage.getItem('userId');
//   const loggedInUserId = storedUserId ? Number(storedUserId) : null;

//   this.attendanceForm = this.fb.group({
//     attendanceId: [0],
//     userId: ['', Validators.required],
//     recordedBy: [loggedInUserId, Validators.required],
//     date: ['', Validators.required],
//     status: ['', Validators.required],
//     course: ['', Validators.required]
//   });

//   if (!loggedInUserId) {
//     this.toastr.error('Logged in user id not found. Please login again.');
//     this.router.navigate(['/login']);
//   }
// }

//   getAttendanceById(id: number): void {
//     this.attendanceService.getAttendanceById(id).subscribe({
//       next: (res: any) => {
//         this.attendanceForm.patchValue({
//           attendanceId: res.attendanceId,
//           userId: res.userId,
//           recordedBy: res.recordedBy,
//           date: res.date ? res.date.split('T')[0] : '',
//           status: res.status,
//           course: res.course
//         });
//       },
//       error: (err) => {
//         console.log('Get attendance by id error:', err);
//         this.toastr.error('Failed to load attendance details');
//       }
//     });
//   }

//   saveAttendance(): void {
//   if (this.attendanceForm.invalid) {
//     this.attendanceForm.markAllAsTouched();
//     this.toastr.warning('Please fill all fields');
//     return;
//   }

//   const recordedByValue = this.attendanceForm.get('recordedBy')?.value;

//   if (!recordedByValue || recordedByValue <= 0) {
//     this.toastr.error('RecordedBy user id is invalid. Please login again.');
//     return;
//   }

//   const formValue = {
//     ...this.attendanceForm.value,
//     userId: Number(this.attendanceForm.value.userId),
//     recordedBy: Number(this.attendanceForm.value.recordedBy),
//     attendanceId: Number(this.attendanceForm.value.attendanceId || 0)
//   };

//   console.log('ATTENDANCE PAYLOAD:', formValue);

//   if (this.isEditMode) {
//     this.attendanceService.updateAttendance(formValue).subscribe({
//       next: (res: string) => {
//         this.toastr.success(res || 'Attendance updated successfully');
//         this.resetForm();
//         this.router.navigate(['/admin/view-attendance']);
//       },
//       error: (err) => {
//         console.log('Update error:', err);
//         this.toastr.error('Failed to update attendance');
//       }
//     });
//   } else {
//     this.attendanceService.createAttendance(formValue).subscribe({
//     next: (res: string) => {
//       this.toastr.success(res || 'Attendance created successfully');
//       this.resetForm();
//       this.router.navigate(['/admin/view-attendance']);
//     },
//       error: (err) => {
//         console.log('Create error:', err);
//         console.log('Create error body:', err.error);
//         this.toastr.error('Failed to create attendance');
//       }
//     });
//   }
// }

//   resetForm(): void {
//     const storedUserId = localStorage.getItem('userId');
//   const loggedInUserId = storedUserId ? Number(storedUserId) : null;

//   this.attendanceForm.reset({
//     attendanceId: 0,
//     userId: '',
//     recordedBy: loggedInUserId,
//     date: '',
//     status: '',
//     course: ''
//   });

//   this.isEditMode = false;
// }
// }


// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { ActivatedRoute, Router } from '@angular/router';
// import { ToastrService } from 'ngx-toastr';

// import { AttendanceServices } from '../../../../Services/Attendance/attendance-services';

// @Component({
//   selector: 'app-add-attendance',
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './add-attendance.html',
//   styleUrl: './add-attendance.css',
// })
// export class AddAttendance {
//   attendanceForm!: FormGroup;
//   isEditMode = false;
//   statusList: string[] = ['Present', 'Absent', 'Leave'];

//   role: string = '';
//   roleId: number = 0;
//   loggedInUserId: number = 0;

//   constructor(
//     private fb: FormBuilder,
//     private attendanceService: AttendanceServices,
//     private toastr: ToastrService,
//     private route: ActivatedRoute,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.role = (localStorage.getItem('role') || '').toLowerCase();
//     this.roleId = Number(localStorage.getItem('roleId') || 0);
//     this.loggedInUserId = Number(localStorage.getItem('userId') || 0);

//     this.createForm();

//     this.route.queryParams.subscribe(params => {
//       const id = Number(params['id']);
//       if (id) {
//         this.isEditMode = true;
//         this.getAttendanceById(id);
//       }
//     });
//   }

//   createForm(): void {
//     this.attendanceForm = this.fb.group({
//       attendanceId: [0],
//       userId: ['', Validators.required],
//       recordedBy: [this.loggedInUserId, Validators.required],
//       date: ['', Validators.required],
//       status: ['', Validators.required],
//       course: ['', Validators.required]
//     });

//     if (!this.loggedInUserId || this.loggedInUserId <= 0) {
//       this.toastr.error('Logged in user id not found. Please login again.');
//       this.router.navigate(['/login']);
//       return;
//     }

//     if (this.role === 'student') {
//       this.attendanceForm.patchValue({
//         userId: this.loggedInUserId
//       });
//       this.attendanceForm.get('userId')?.disable();
//     }
//   }

//   getAttendanceById(id: number): void {
//     this.attendanceService.getAttendanceById(id).subscribe({
//       next: (res: any) => {
//         this.attendanceForm.patchValue({
//           attendanceId: res.attendanceId,
//           userId: res.userId,
//           recordedBy: res.recordedBy,
//           date: res.date ? res.date.split('T')[0] : '',
//           status: res.status,
//           course: res.course
//         });

//         if (this.role === 'student') {
//           this.attendanceForm.get('userId')?.disable();
//         }
//       },
//       error: (err) => {
//         console.log('Get attendance by id error:', err);
//         this.toastr.error('Failed to load attendance details');
//       }
//     });
//   }

//   saveAttendance(): void {
//     if (this.attendanceForm.invalid) {
//       this.attendanceForm.markAllAsTouched();
//       this.toastr.warning('Please fill all fields');
//       return;
//     }

//     const rawValue = this.attendanceForm.getRawValue();

//     const payload = {
//       attendanceId: Number(rawValue.attendanceId || 0),
//       userId: Number(rawValue.userId),
//       recordedBy: Number(this.loggedInUserId),
//       date: rawValue.date,
//       status: rawValue.status,
//       course: rawValue.course
//     };

//     if (!payload.recordedBy || payload.recordedBy <= 0) {
//       this.toastr.error('RecordedBy user id is invalid. Please login again.');
//       return;
//     }

//     console.log('Attendance payload:', payload);

//     if (this.isEditMode) {
//       this.attendanceService.updateAttendance(payload).subscribe({
//         next: (res: any) => {
//           this.toastr.success(res || 'Attendance updated successfully');
//           this.resetForm();
//           this.router.navigate(['/admin/view-attendance']);
//         },
//         error: (err) => {
//           console.log('Update error:', err);
//           this.toastr.error('Failed to update attendance');
//         }
//       });
//     } else {
//       this.attendanceService.createAttendance(payload).subscribe({
//         next: (res: any) => {
//           this.toastr.success(res || 'Attendance created successfully');
//           this.resetForm();
//           this.router.navigate(['/admin/view-attendance']);
//         },
//         error: (err) => {
//           console.log('Create error:', err);
//           this.toastr.error('Failed to create attendance');
//         }
//       });
//     }
//   }

//   resetForm(): void {
//     this.attendanceForm.reset({
//       attendanceId: 0,
//       userId: this.role === 'student' ? this.loggedInUserId : '',
//       recordedBy: this.loggedInUserId,
//       date: '',
//       status: '',
//       course: ''
//     });

//     if (this.role === 'student') {
//       this.attendanceForm.get('userId')?.disable();
//     } else {
//       this.attendanceForm.get('userId')?.enable();
//     }

//     this.isEditMode = false;
//   }
// }



import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

import { AttendanceServices } from '../../../../Services/Attendance/attendance-services';

@Component({
  selector: 'app-add-attendance',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-attendance.html',
  styleUrl: './add-attendance.css',
})
export class AddAttendance {
  attendanceForm!: FormGroup;
  isEditMode = false;
  statusList: string[] = ['Present', 'Absent', 'Leave'];

  role: string = '';
  roleId: number = 0;
  loggedInUserId: number = 0;

  constructor(
    private fb: FormBuilder,
    private attendanceService: AttendanceServices,
    private toastr: ToastrService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.role = (localStorage.getItem('role') || '').toLowerCase();
    this.roleId = Number(localStorage.getItem('roleId') || 0);
    this.loggedInUserId = Number(localStorage.getItem('userId') || 0);

    this.createForm();

    this.route.queryParams.subscribe(params => {
      const id = Number(params['id']);
      if (id) {
        this.isEditMode = true;
        this.getAttendanceById(id);
      }
    });
  }

  createForm(): void {
    this.attendanceForm = this.fb.group({
      attendanceId: [0],
      userId: ['', Validators.required],
      recordedBy: [this.loggedInUserId, Validators.required],
      date: ['', Validators.required],
      status: ['', Validators.required],
      course: ['', Validators.required]
    });

    if (!this.loggedInUserId || this.loggedInUserId <= 0) {
      this.toastr.error('Logged in user id not found. Please login again.');
      this.router.navigate(['/login']);
      return;
    }

    // STUDENT -> only own id
    if (this.role === 'student') {
      this.attendanceForm.patchValue({
        userId: this.loggedInUserId,
        recordedBy: this.loggedInUserId
      });

      this.attendanceForm.get('userId')?.disable();
      this.attendanceForm.get('recordedBy')?.disable();
    }
  }

  getAttendanceById(id: number): void {
    this.attendanceService.getAttendanceById(id).subscribe({
      next: (res: any) => {
        this.attendanceForm.patchValue({
          attendanceId: res.attendanceId,
          userId: res.userId,
          recordedBy: res.recordedBy,
          date: res.date ? res.date.split('T')[0] : '',
          status: res.status,
          course: res.course
        });

        if (this.role === 'student') {
          this.attendanceForm.patchValue({
            userId: this.loggedInUserId,
            recordedBy: this.loggedInUserId
          });

          this.attendanceForm.get('userId')?.disable();
          this.attendanceForm.get('recordedBy')?.disable();
        }
      },
      error: (err) => {
        console.log('Get attendance by id error:', err);
        this.toastr.error('Failed to load attendance details');
      }
    });
  }

  saveAttendance(): void {
    if (this.attendanceForm.invalid) {
      this.attendanceForm.markAllAsTouched();
      this.toastr.warning('Please fill all fields');
      return;
    }

    const rawValue = this.attendanceForm.getRawValue();

    // STUDENT -> force own id only
    let finalUserId = Number(rawValue.userId);
    let finalRecordedBy = Number(rawValue.recordedBy);

    if (this.role === 'student') {
      finalUserId = this.loggedInUserId;
      finalRecordedBy = this.loggedInUserId;
    }

    const payload = {
      attendanceId: Number(rawValue.attendanceId || 0),
      userId: finalUserId,
      recordedBy: finalRecordedBy,
      date: rawValue.date,
      status: rawValue.status,
      course: rawValue.course
    };

    console.log('Attendance payload:', payload);

    if (this.isEditMode) {
      this.attendanceService.updateAttendance(payload).subscribe({
        next: (res: any) => {
          this.toastr.success(res || 'Attendance updated successfully');
          this.resetForm();
          this.router.navigate(['/admin/view-attendance']);
        },
        error: (err) => {
          console.log('Update error:', err);
          this.toastr.error('Failed to update attendance');
        }
      });
    } else {
      this.attendanceService.createAttendance(payload).subscribe({
        next: (res: any) => {
          this.toastr.success(res || 'Attendance created successfully');
          this.resetForm();
          this.router.navigate(['/admin/view-attendance']);
        },
        error: (err) => {
          console.log('Create error:', err);
          this.toastr.error('Failed to create attendance');
        }
      });
    }
  }

  resetForm(): void {
    this.attendanceForm.reset({
      attendanceId: 0,
      userId: this.role === 'student' ? this.loggedInUserId : '',
      recordedBy: this.loggedInUserId,
      date: '',
      status: '',
      course: ''
    });

    if (this.role === 'student') {
      this.attendanceForm.get('userId')?.disable();
      this.attendanceForm.get('recordedBy')?.disable();
    } else {
      this.attendanceForm.get('userId')?.enable();
      this.attendanceForm.get('recordedBy')?.enable();
    }

    this.isEditMode = false;
  }
}