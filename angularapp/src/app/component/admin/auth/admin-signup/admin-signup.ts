import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; // ⬅️ Import Router

@Component({
  selector: 'app-admin-signup',
  templateUrl: './admin-signup.html',
  styleUrls: ['./admin-signup.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink] // ⬅️ Corrected imports array
})
export class AdminSignupComponent {
  fullName: string = '';
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {} // ⬅️ Inject Router

  signup() {
    if (!this.fullName || !this.username || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match!';
      return;
    }

    this.errorMessage = '';
    alert('Signup request submitted! An admin will review your access.');

    // Store admin data
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('adminName', this.fullName);
      localStorage.setItem('adminEmail', this.username);
    }

    // Clear form
    this.fullName = '';
    this.username = '';
    this.password = '';
    this.confirmPassword = '';

    // Redirect to admin login to wait for approval
    this.router.navigate(['/admin/auth/login']);
  }
}
