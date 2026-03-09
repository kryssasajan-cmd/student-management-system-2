import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    // Simulating authentication. Change to true to allow access.
    // In a real app, this would check an auth service.
    const isAuthenticated = true; 
    
    if (!isAuthenticated) {
      alert('Access Denied. Please login first.');
      this.router.navigate(['/students']);
      return false;
    }
    return true;
  }
}
