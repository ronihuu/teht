import { Component, OnInit } from '@angular/core';
import { Credential } from '../credential';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-loginform',
  styleUrl: './loginform.css',
  templateUrl: './loginform.html',
})
export class Loginform implements OnInit {
  creds: Credential[];
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {
    this.creds = [];
  }

  ngOnInit(): void {
    this.getCreds();
  }

  onSubmit(formData: Credential, isValid: boolean | null, form: NgForm): void {
    if (isValid) {
      if (
        formData.username === this.creds[0].username &&
        formData.password === this.creds[0].password
      ) {
        //autentikaatio onnistunut
        //authservice:ssä kirjataan isLoggedIn trueksi, jos tunnarit oikein
        this.authService.isLoggedIn.set(true);
        console.log('Kirjautuminen onnistui');
        //hypätään regform-näkymään, jos tunnarit oikein
        this.router.navigate(['/regform']);
        // jos tunnarit väärin
      } else {
        this.errorMessage = 'Väärät tunnarit';
        console.log('Kirjautuminen epäonnistui');
        form.resetForm();
      }
    }
  }
  getCreds(): void {
    this.authService.getCreds().subscribe((creds) => {
      this.creds = creds;
    });
  }
}
