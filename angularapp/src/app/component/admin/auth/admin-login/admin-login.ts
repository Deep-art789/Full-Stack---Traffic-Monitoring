import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.html',
  styleUrls: ['./admin-login.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink]
})
export class AdminLoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}

  login() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter username and password.';
      return;
    }
    this.errorMessage = '';
    this.router.navigate(['/admin-dashboard']);
  }

  forgotPassword() {
    alert('Redirecting to Forgot Password page...');
    // Navigate to forgot password page
  }
}
