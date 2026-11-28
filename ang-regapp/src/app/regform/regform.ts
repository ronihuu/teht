import { Component, OnInit } from '@angular/core';
import { Registration } from '../registration';
import { RegService } from '../reg.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-regform',
  styleUrl: './regform.css',
  templateUrl: './regform.html',
})
export class Regform implements OnInit {
  constructor(
    private regService: RegService,
    private router: Router,
  ) {}

  ngOnInit(): void {}

  onSubmit(formData: any) {
    if (formData.sauna !== true) {
      formData.sauna = 'En osallistu';
    } else if (formData.sauna === true) {
      formData.sauna = 'Osallistun';
    }
    console.log(formData);

    this.regService
      .postReg({
        name: formData.name,
        email: formData.email,
        food: formData.food,
        sauna: formData.sauna,
      } as Registration)
      .subscribe();
  }

  navigateToRegList() {
    this.router.navigate(['/']);
  }
}
