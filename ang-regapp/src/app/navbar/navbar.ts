import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements OnInit {
  constructor(
    public authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {}

  //metodi, jolla kirjaudutaan ulos
  logOut() {
    this.authService.isLoggedIn.set(false);
    this.router.navigate(['/loginform']);
    console.log('Kirjauduttu ulos');
  }
}
