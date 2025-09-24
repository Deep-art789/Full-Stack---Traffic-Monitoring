import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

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

  constructor(private router: Router) {}

  onSubmit(): void {
    this.errorMessage = '';

    if (this.signupForm.password !== this.signupForm.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    if (!this.termsAccepted) {
      this.errorMessage = 'You must accept the terms';
      return;
    }

    if (this.signupForm.fullName && this.signupForm.email && this.signupForm.phone && this.signupForm.password) {
      console.log('Signing up with:', this.signupForm);
      // Navigate to dashboard after signup
      this.router.navigate(['/user/dashboard']);
    } else {
      this.errorMessage = 'Please fill in all required fields';
    }
  }
}
