import { Routes } from '@angular/router';
// import { Login } from './Features/Component/login/login';
// import { Signup } from './Features/Component/signup/signup';
// // import { AdminDashboard } from './Features/Component/Admin/admin-dashboard/admin-dashboard';
// import { StaffDashboard } from './Features/Component/Staff/staff-dashboard/staff-dashboard';
// import { StudentDashboard } from './Features/Component/Studentf/student-dashboard/student-dashboard';
import { AddAttendance } from './Features/Component/Admin/add-attendance/add-attendance';
import { NewUser } from './Features/Component/Admin/new-user/new-user';
import { ViewAttendance } from './Features/Component/Admin/view-attendance/view-attendance';
import { ViewUsers } from './Features/Component/Admin/view-users/view-users';
import { AdminLayout } from './Layout/Admin/admin-layout/admin-layout';
import { Register } from './Features/Component/Admin/register/register';
import { Login } from './Features/Component/login/login';
import { authGuardGuard } from './Guard/auth-guard-guard';

export const routes: Routes = [
    
  // { path: 'signup', component: Signup },
  //   // { path: 'dashboard', component: AdminDashboard },
  //   // { path: 'admin-dashboard', component: AdminDashboard },
  // { path: 'staff-dashboard', component: StaffDashboard },
  // { path: 'student-dashboard', component: StudentDashboard },

  // //Admin
  // // { path: 'admin-dashboard', component: AdminDashboard },
  // { path: 'admin/add-attendance', component: AddAttendance },
  // { path: 'admin/new-user', component: NewUser },
  // { path: 'admin/view-attendance', component: ViewAttendance },
  // { path: 'admin/view-users', component: ViewUsers }

  {path:'', redirectTo: 'login', pathMatch:'full'},
    { path: 'login', component: Login },
    
  {path: 'admin',
    component: AdminLayout,
    canActivate: [authGuardGuard],
    children: [
      { path: 'new-user', component: NewUser },
      { path: 'register', component: Register },
      { path: 'add-attendance', component: AddAttendance },
      { path: 'view-attendance', component: ViewAttendance },
      { path: 'view-users', component: ViewUsers }, 
      { path: '', redirectTo: 'view-attendance', pathMatch: 'full' }
    ]
  }

  // { path: '', redirectTo: 'admin', pathMatch: 'full' }
];

