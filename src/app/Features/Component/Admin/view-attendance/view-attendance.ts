import { Component } from '@angular/core';
import { AttendanceServices } from '../../../../Services/Attendance/attendance-services';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserServices } from '../../../../Services/User/user-services';

@Component({
  selector: 'app-view-attendance',
  imports: [CommonModule],
  templateUrl: './view-attendance.html',
  styleUrl: './view-attendance.css',
})
export class ViewAttendance 
//   attendanceList: any[] = [];

//   constructor(
//     private attendanceService: AttendanceServices,
//     private toastr: ToastrService,
//     private router: Router
//   ) {}

//   ngOnInit(): void {
//     this.loadAttendance();
//   }

//   loadAttendance(): void {
//     this.attendanceService.getAllAttendance().subscribe({
//       next: (res: any) => {
//         this.attendanceList = res;
//       },
//       error: (err) => {
//         console.log('Load attendance error:', err);
//         this.toastr.error('Failed to load attendance list');
//       }
//     });
//   }

//   editAttendance(id: number): void {
//   this.router.navigate(['/admin/add-attendance'], {
//     queryParams: { id: id }
//   });
//   }

//   deleteAttendance(id: number): void {
//     const confirmDelete = confirm('Are you sure you want to delete this attendance?');

//     if (confirmDelete) {
//       this.attendanceService.deleteAttendance(id).subscribe({
//         next: () => {
//           this.toastr.success('Attendance deleted successfully');
//           this.loadAttendance();
//         },
//         error: (err) => {
//           console.log('Delete error:', err);
//           this.toastr.error('Failed to delete attendance');
//         }
//       });
//     }
//   }
// }
{
  attendanceList: any[] = [];
  allUsers: any[] = [];

  roleId: number = 0;
  role: string = '';
  loggedInUserId: number = 0;

  constructor(
    private attendanceService: AttendanceServices,
    private toastr: ToastrService,
    private router: Router,
    private userService: UserServices
  ) {}

  ngOnInit(): void {
  this.roleId = Number(localStorage.getItem('roleId') || 0);
  this.role = (localStorage.getItem('role') || '').toLowerCase();
  this.loggedInUserId = Number(localStorage.getItem('userId') || 0);

  console.log('roleId:', this.roleId);
  console.log('role:', this.role);
  console.log('loggedInUserId:', this.loggedInUserId);

  this.loadUsersAndAttendance();
}

  loadUsersAndAttendance(): void {
    this.userService.getAllUsers().subscribe({
      next: (users: any[]) => {
        this.allUsers = users || [];
        this.loadAttendance();
      },
      error: (err) => {
        console.log('Load users error:', err);
        this.toastr.error('Failed to load users');
      }
    });
  }

  loadAttendance(): void {
  this.attendanceService.getAllAttendance().subscribe({
    next: (res: any) => {
      console.log('Attendance response:', res);

      const allAttendance = Array.isArray(res) ? res : [];

      // ADMIN -> all attendance
      if (this.roleId === 1 || this.role === 'admin') {
        this.attendanceList = allAttendance;
        return;
      }

      // STAFF -> own attendance + all students attendance
      if (this.roleId === 2 || this.role === 'staff') {
        const allowedUserIds = this.allUsers
          .filter((u: any) =>
            Number(u.roleId) === 3 || Number(u.id) === this.loggedInUserId
          )
          .map((u: any) => Number(u.id));

        this.attendanceList = allAttendance.filter((a: any) =>
          allowedUserIds.includes(Number(a.userId))
        );
        return;
      }

      // STUDENT -> only own attendance
      if (this.roleId === 3 || this.role === 'student') {
        this.attendanceList = allAttendance.filter((a: any) =>
          Number(a.userId) === this.loggedInUserId
        );
        return;
      }

      this.attendanceList = [];
    },
    error: (err) => {
      console.log('Load attendance error:', err);
      this.toastr.error('Failed to load attendance list');
    }
  });
}

  editAttendance(id: number): void {
    if (!(this.roleId === 1 || this.roleId === 2)) {
    this.toastr.warning('You are not allowed to edit attendance');
    return;
  }

  this.router.navigate(['/admin/add-attendance'], {
    queryParams: { id }
  });
  }

  deleteAttendance(id: number): void {
  const isAdminUser = this.roleId === 1 || this.role === 'admin';

  console.log('Delete clicked');
  console.log('roleId:', this.roleId);
  console.log('role:', this.role);
  console.log('isAdminUser:', isAdminUser);

  if (!isAdminUser) {
    this.toastr.warning('Only admin can delete attendance');
    return;
  }

  const ok = confirm('Are you sure you want to delete this attendance?');
  if (!ok) return;

  this.attendanceService.deleteAttendance(id).subscribe({
    next: (res: any) => {
      this.toastr.success(res || 'Attendance deleted successfully');
      this.loadAttendance();
    },
    error: (err) => {
      console.log('Delete error:', err);
      this.toastr.error('Failed to delete attendance');
    }
  });
}
}