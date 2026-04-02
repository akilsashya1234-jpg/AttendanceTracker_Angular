import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../Services/Auth/auth-service';
// import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

loginForm;

  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService,
    private auth: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

login() {
  this.toastr.clear();

  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    this.toastr.warning('Please enter username and password');
    return;
  }

  this.auth.login(this.loginForm.value).subscribe({
    next: (res: any) => {
      console.log('Login response:', res);

  this.auth.saveLoginData(
    res.token,
    res.role,
    res.userId,
    res.userName,
    res.roleId
  );

  const role = (res.role || '').toLowerCase();

  this.toastr.success('Login successful');

  if (role === 'admin' || role === 'staff' || role === 'student') {
    this.router.navigate(['/admin']);
  } else {
    this.toastr.error('Invalid role');
    this.auth.logout();
  }
    //   console.log('Login response:', res);

    //   const role = (res.role || '').toLowerCase();
    //   const userId = Number(res.userId);

    //   localStorage.setItem('token', res.token || '');
    //   localStorage.setItem('userId', userId.toString());
    //   localStorage.setItem('role', res.role || '');
    //   localStorage.setItem('userName', this.loginForm.value.userName || '');

    //   if (role === 'admin' || role === 'staff') {
    //     this.toastr.success('Login successful');
    //     this.router.navigate(['/admin']);
    //   } 
    //   else if (role === 'student') {
    //     this.toastr.info('Student dashboard not created yet');
    //     this.auth.logout();
    //   } 
    //   else {
    //     this.toastr.error('Invalid role');
    //     this.auth.logout();
    //   }
    // },
    // error: (err) => {
    //   console.log('Login error:', err);
    //   this.toastr.error('Invalid username or password');
    }
  });

}}