import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  signupForm = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  };

  termsAccepted: boolean = false;
  errorMessage: string = '';

  // On successful signup, navigate to dashboard or login
  onSubmit(): void {
    // Clear previous errors
    this.errorMessage = '';

    // Validate form (basic check)
    if (this.signupForm.password !== this.signupForm.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (!this.termsAccepted) {
      this.errorMessage = 'You must accept the terms and conditions';
      return;
    }

    // Simulate signup - replace with actual authentication service
    if (this.signupForm.fullName && this.signupForm.email && this.signupForm.phone && this.signupForm.password) {
      console.log('Signing up with:', this.signupForm);
      // Navigate to dashboard after successful signup
      // this.router.navigate(['/user/dashboard']);
      this.errorMessage = ''; // Clear on success
    } else {
      this.errorMessage = 'Please fill in all required fields';
    }
  }

  // Navigate to login
  goToLogin(): void {
    // this.router.navigate(['/auth/login']);
  }
}
