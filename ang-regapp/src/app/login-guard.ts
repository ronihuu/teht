// Funktionaalinen guard, jolla suojataan reitti loggautumattomilta käyttäjiltä
import { inject } from '@angular/core/primitives/di';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

/*
loginGuard on ns. funktionaalinen guard, joka tuli käyttöön Angularin versiossa 15.
Jos loginGuard palauttaa true, reitti toimii. Muuten Guard palauttaa reitin 
loginform-näkymään, jota ei ole olemassa, joten käyttäjä ohjataan error-näkymään.
*/

export function loginGuard(): boolean {
  if (inject(AuthService).isLoggedIn() === true) {
    return true;
  } else {
    inject(Router).navigate(['/loginform']);
    return false;
  }
}
