import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from '../authentication.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(private authService: AuthenticationService, private router: Router) {}

  login(): void {
    this.error = '';
    this.loading = true;
    this.authService.authenticate(this.email, this.password).subscribe({
      next: (res: any) => {
        this.loading = false;
        const role = (res.userRole || sessionStorage.getItem('userRole') || '').toLowerCase();
        this.router.navigate([role === 'admin' ? '/adminpanel' : '/userpanel']);
      },
      error: () => {
        this.loading = false;
        this.error = 'Invalid email or password. Please try again.';
      }
    });
  }
}
