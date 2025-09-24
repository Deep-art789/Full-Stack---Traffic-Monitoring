import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm = {
    email: '',
    password: ''
  };

  errorMessage: string = '';

  constructor(private router: Router) {}

  onSubmit(): void {
    if (!this.loginForm.email || !this.loginForm.password) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    // Demo logic - replace with real API call
    if (this.loginForm.email === 'admin-login') {
      this.router.navigate(['/admin/auth/login']);
      return;
    }

    console.log('Logging in with:', this.loginForm);
    this.errorMessage = '';

    // Navigate to dashboard after successful login
    this.router.navigate(['/user/dashboard']);
  }
}
