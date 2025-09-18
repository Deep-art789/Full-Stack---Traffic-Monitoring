import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { FormsModule } from '@angular/forms'; // ⬅️ Import FormsModule
import { CommonModule, isPlatformBrowser } from '@angular/common'; // ⬅️ Import CommonModule

@Component({
  selector: 'app-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
  standalone: true, // ⬅️ Add this if the component is standalone
  imports: [CommonModule, FormsModule] // ⬅️ Add both modules here
})
export class ProfileComponent implements OnInit {
  // User information data
  user = {
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'Administrator',
    activityLink: '#'
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const storedName = localStorage.getItem('adminName');
      const storedEmail = localStorage.getItem('adminEmail');
      if (storedName) {
        this.user.name = storedName;
      }
      if (storedEmail) {
        this.user.email = storedEmail;
      }
    }
  }

  // Model for the password change form
  changePasswordForm = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  // Model for 2FA toggle
  twoFAEnabled = false;

  // Model for dashboard view selection
  dashboardView = 'default';

  // Model for notification preferences
  notificationPreferences = {
    email: true,
    sms: false,
    severity: 'All'
  };

  changePassword() {
    if (!this.changePasswordForm.currentPassword || !this.changePasswordForm.newPassword || !this.changePasswordForm.confirmPassword) {
      alert('Please fill in all password fields.');
      return;
    }
    if (this.changePasswordForm.newPassword !== this.changePasswordForm.confirmPassword) {
      alert('New passwords do not match.');
      return;
    }
    alert('Password changed successfully!');
    this.changePasswordForm = { currentPassword: '', newPassword: '', confirmPassword: '' };
  }

  toggle2FA() {
    alert(`Two-Factor Authentication is now ${this.twoFAEnabled ? 'enabled' : 'disabled'}.`);
  }

  savePreferences() {
    alert('Preferences saved successfully!');
  }
}