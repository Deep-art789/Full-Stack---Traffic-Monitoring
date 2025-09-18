import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../../model/user/user';
import { UserService } from '../../../service/user';

@Component({
  selector: 'app-user-profile',
  templateUrl: './profile.html',
  styleUrls: ['./profile.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ProfileComponent implements OnInit {
  currentUser: User | null = null;
  loading = true;
  error: string | null = null;
  editing = false;
  editUser: Partial<User> = {};
  oldPassword = '';
  newPassword = '';
  confirmPassword = '';

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private userService: UserService
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const userId = parseInt(localStorage.getItem('userId') || '0', 10);
      if (userId) {
        this.loadCurrentUser(userId);
      } else {
        this.error = 'User not logged in';
        this.loading = false;
      }
    }
  }

  loadCurrentUser(userId: number): void {
    this.loading = true;
    this.error = null;
    this.userService.getUser(userId).subscribe({
      next: (user: User) => {
        this.currentUser = user;
        this.loading = false;
      },
      error: (err: any) => {
        console.error('Error loading user:', err);
        this.error = 'Failed to load profile';
        this.loading = false;
      }
    });
  }

  startEdit(): void {
    if (this.currentUser) {
      this.editing = true;
      this.editUser = { ...this.currentUser };
      delete (this.editUser as any).password; // Don't edit current password
    }
  }

  saveEdit(): void {
    if (this.currentUser && this.editUser.userid) {
      const updateData = { ...this.editUser } as User;
      delete updateData.password;
      this.userService.updateUser(this.editUser.userid, updateData).subscribe({
        next: (updatedUser: User) => {
          this.currentUser = updatedUser;
          this.editing = false;
          this.editUser = {};
        },
        error: (err: any) => {
          console.error('Error updating profile:', err);
          this.error = 'Failed to update profile';
        }
      });
    }
  }

  cancelEdit(): void {
    this.editing = false;
    this.editUser = {};
  }

  changePassword(): void {
    if (this.newPassword !== this.confirmPassword) {
      this.error = 'New passwords do not match';
      return;
    }
    if (this.currentUser) {
      const updateData = {
        ...this.currentUser,
        password: this.newPassword
      } as User;
      this.userService.updateUser(this.currentUser.userid, updateData).subscribe({
        next: () => {
          this.oldPassword = '';
          this.newPassword = '';
          this.confirmPassword = '';
          this.error = null;
        },
        error: (err: any) => {
          console.error('Error changing password:', err);
          this.error = 'Failed to change password';
        }
      });
    }
  }
}
