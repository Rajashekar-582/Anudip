import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from '../authentication.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  buttonFlag = false;   // true when logged in
  username = '';
  user = false;
  admin = false;

  constructor(private authService: AuthenticationService, private router: Router) {}

  ngOnInit() {
    const role = (sessionStorage.getItem('userRole') || '').toLowerCase();
    this.admin = role === 'admin';
    this.user = role === 'user';
    this.buttonFlag = this.authService.isUserLoggedIn();
    this.username = sessionStorage.getItem('username') || '';
  }

  logout() {
    this.authService.logOut();
    this.router.navigate(['/login']);
  }
}
