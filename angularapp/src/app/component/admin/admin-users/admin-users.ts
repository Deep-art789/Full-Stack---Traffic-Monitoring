import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../../model/user/user';
import { UserService } from '../../../service/user';

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.html',
  styleUrls: ['./admin-users.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class AdminUsersComponent implements OnInit {
  searchTerm = '';
  selectedUser: User | null = null;
  loading = false;
  error: string | null = null;
  editing = false;
  editUser: Partial<User> = {};
  newUser = { name: '', email: '', phoneNumber: '', password: '', role: 'User' };
  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.error = null;
    this.userService.getUsers().subscribe({
      next: (users: User[]) => {
        this.users = users;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading users:', error);
        this.error = 'Failed to load users';
        this.loading = false;
      }
    });
  }

  get totalUsers(): number {
    return this.users.length;
  }

  get filteredUsers(): User[] {
    if (!this.searchTerm) {
      return this.users;
    }
    const term = this.searchTerm.toLowerCase();
    return this.users.filter(user =>
      user.userid.toString().includes(term) ||
      user.name.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.phoneNumber.includes(term) ||
      user.role.toLowerCase().includes(term)
    );
  }

  viewUser(user: User): void {
    this.selectedUser = user;
    this.editing = false;
  }

  closeDetails(): void {
    this.selectedUser = null;
    this.editing = false;
    this.editUser = {};
  }

  startEdit(user: User): void {
    this.selectedUser = user;
    this.editing = true;
    this.editUser = { ...user };
    delete (this.editUser as any).password; // Don't edit password in UI
  }

  saveEdit(): void {
    if (this.selectedUser && this.editUser.userid) {
      const updateData = { ...this.editUser } as User;
      delete updateData.password; // Don't update password here
      this.userService.updateUser(this.editUser.userid, updateData).subscribe({
        next: (updatedUser: User) => {
          const index = this.users.findIndex(u => u.userid === updatedUser.userid);
          if (index !== -1) {
            this.users[index] = updatedUser;
          }
          this.closeDetails();
        },
        error: (error: any) => {
          console.error('Error updating user:', error);
          this.error = 'Failed to update user';
        }
      });
    }
  }

  addUser(): void {
    if (!this.newUser.name || !this.newUser.email || !this.newUser.phoneNumber || !this.newUser.password || !this.newUser.role) {
      alert('Please fill in all required fields.');
      return;
    }
    this.userService.createUser(this.newUser as User).subscribe({
      next: (createdUser: User) => {
        this.users.push(createdUser);
        this.newUser = { name: '', email: '', phoneNumber: '', password: '', role: 'User' };
      },
      error: (error: any) => {
        console.error('Error adding user:', error);
        this.error = 'Failed to add user';
      }
    });
  }

  removeUser(userId: number): void {
    if (confirm(`Are you sure you want to remove this user?`)) {
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          this.users = this.users.filter(u => u.userid !== userId);
          if (this.selectedUser?.userid === userId) {
            this.closeDetails();
          }
        },
        error: (error: any) => {
          console.error('Error deleting user:', error);
          this.error = 'Failed to delete user';
        }
      });
    }
  }
}
