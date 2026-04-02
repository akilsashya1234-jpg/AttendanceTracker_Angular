import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../Services/Auth/auth-service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  signupForm;

  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService,
    private auth: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      id: [0],
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      roleId: [1, Validators.required],
      fullname: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      department: ['', Validators.required],
      year: [0, Validators.required]
    });
  }

  signup() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      this.toastr.warning('Please fill all fields');
      return;
    }

    // const signupData = {
    //   ...this.signupForm.value,
    //   dob: new Date(this.signupForm.value.dob).toISOString()
    // };

    const signupData = this.signupForm.value;
    console.log('Sending signup data:', signupData);

    this.auth.register(signupData).subscribe({
      next: (res: any) => {
        console.log('Register success response:', res);
        this.toastr.success('Registration successful');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log('Register error:', err);
        this.toastr.error('Registration failed');
      }
    });
  }
}