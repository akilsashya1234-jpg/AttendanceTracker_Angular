// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { Router, RouterModule } from '@angular/router';
// import { AuthService } from '../../../Services/Auth/auth-service';

// @Component({
//   selector: 'app-admin-layout',
//   imports: [CommonModule, RouterModule],
//   standalone:true,
//   templateUrl: './admin-layout.html',
//   styleUrl: './admin-layout.css',
// })
// export class AdminLayout {
// //    constructor(private router: Router) {}

// //   logout() {
// //     localStorage.removeItem('token');
// //     this.router.navigate(['/login']);
// //   }
// // }

// userName: string | null = '';
//   role: string | null = '';
//   roleId: string | null = '';

//   constructor(
//     private router: Router,
//     private auth: AuthService
//   ) {}

//   ngOnInit(): void {
//     this.userName = localStorage.getItem('userName');
//     this.role = localStorage.getItem('role');
//     this.roleId = localStorage.getItem('roleId');

//     if (!(this.roleId === '1' || this.role?.toLowerCase() === 'admin')) {
//       this.router.navigate(['/login']);
//     }
//   }

//   logout() {
//     this.auth.logout();
//     this.router.navigate(['/login']);
//   }
// }

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../Services/Auth/auth-service';
import { UserServices } from '../../../Services/User/user-services';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout implements OnInit {
  userName: string | null = '';
  role: string = '';
  loggedInUserId: number = 0;
  panelTitle: string = 'Dashboard';

  showProfilePopup: boolean = false;
  userDetails: any = null;
  isLoadingProfile: boolean = false;

  constructor(
    private router: Router,
    public auth: AuthService,
    private userService: UserServices
  ) {}

  ngOnInit(): void {
    this.userName = localStorage.getItem('userName');
    this.role = (localStorage.getItem('role') || '').toLowerCase();
    this.loggedInUserId = Number(localStorage.getItem('userId') || 0);

    if (this.role === 'admin') {
      this.panelTitle = 'Admin Panel';
    } else if (this.role === 'staff') {
      this.panelTitle = 'Staff Panel';
    } else if (this.role === 'student') {
      this.panelTitle = 'Student Panel';
    } else {
      this.panelTitle = 'Dashboard';
    }

    if (!(this.role === 'admin' || this.role === 'staff' || this.role === 'student')) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.loggedInUserId > 0) {
      this.loadLoggedInUserDetails();
    }
  }

  loadLoggedInUserDetails(): void {
    this.isLoadingProfile = true;

    this.userService.getUserById(this.loggedInUserId).subscribe({
      next: (res: any) => {
        this.userDetails = res;
        this.isLoadingProfile = false;
      },
      error: (err) => {
        console.log('Profile load error:', err);
        this.isLoadingProfile = false;
      }
    });
  }

  openProfilePopup(): void {
    if (!this.userDetails && this.loggedInUserId > 0) {
      this.loadLoggedInUserDetails();
    }
    this.showProfilePopup = true;
  }

  closeProfilePopup(): void {
    this.showProfilePopup = false;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}