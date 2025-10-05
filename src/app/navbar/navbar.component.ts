import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [HttpClientModule,RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(private router: Router) {}

  logout() {
    // Clear session/local storage
    localStorage.clear();
    sessionStorage.clear();

    // Optionally show a message
    alert('Logged out successfully.');

    // Redirect to login page
    this.router.navigate(['/login']);
  }
}

