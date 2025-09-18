import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
  standalone: true,
  imports: [RouterLink]
})
export class Navbar {
  constructor(private router: Router) {}

  logout() {
    // Placeholder for logout logic
    this.router.navigate(['/login']);
  }
}
