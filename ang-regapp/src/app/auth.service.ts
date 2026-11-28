import { HttpClient } from '@angular/common/http';
import { Service, signal } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Credential } from './credential'; // tunnarin tyyppi
import { inject } from '@angular/core';

@Service()
export class AuthService {
  //yhdistäminen in-memory-data-service.ts:ssä määriteltyyn apiin
  private apiUrl = 'api/creds'; // URL to web api
  isLoggedIn = signal(false); // oletuksena ei olla kirjautuneita

  private http = inject(HttpClient);
  constructor() {}

  //metodi, jolla haetaan oikeat tunnarit in-memory-data-servicestä
  getCreds(): Observable<Credential[]> {
    return this.http.get<Credential[]>(this.apiUrl);
  }
}
