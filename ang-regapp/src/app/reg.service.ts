import { OnInit, Service } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Registration } from './registration'; // ilmoittautumisen tyyppi
import { Observable } from 'rxjs/internal/Observable';
import { inject } from '@angular/core';

/**
 * Palvelu, jolla käsitellään ilmoittautumisia
 */
@Service()
export class RegService {
  private apiUrl = 'api/regs'; // URL to web api
  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  private http = inject(HttpClient);

  constructor() {}

  //metodi, jolla haetaan ilmoittautumiset in-memory-data-servicestä
  getRegs(): Observable<Registration[]> {
    return this.http.get<Registration[]>(this.apiUrl);
  }

  postReg(newreg: Registration): Observable<Registration> {
    return this.http.post<Registration>(this.apiUrl, newreg, this.httpOptions);
  }
}
