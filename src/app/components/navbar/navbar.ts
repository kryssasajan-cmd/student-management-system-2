import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styles: `
    .navbar-container {
      margin: 15px 20px;
      border-radius: 16px;
      background: var(--primary-gradient);
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      overflow: hidden;
    }
    mat-toolbar {
      background: transparent !important;
      color: white;
    }
    .spacer { flex: 1 1 auto; }
    .nav-btn {
      margin: 0 5px;
      border-radius: 8px;
    }
    .active-link {
      background: rgba(255, 255, 255, 0.2);
    }
  `
})
export class NavbarComponent {}
