import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  constructor(private router: Router) {}
  loginForm = {
    email: '',
    password: ''
  };

  // On successful login, navigate to dashboard
  onSubmit(): void {
    // Simulate login - replace with actual authentication service
    if (this.loginForm.email === 'admin-login') {
      this.router.navigate(['/admin/auth/login']);
      return;
    }

    if (this.loginForm.email && this.loginForm.password) {
      // In real app: call authentication service
      console.log('Logging in with:', this.loginForm);
      // Navigate to dashboard
      this.router.navigate(['/user/dashboard']);
    }
  }

  // Navigate to signup
  goToSignup(): void {
    // this.router.navigate(['/auth/signup']);
  }
}
