import { Component, OnInit } from '@angular/core';
import { Registration } from '../registration';
import { RegService } from '../reg.service';

@Component({
  imports: [],
  selector: 'app-reglist',
  styleUrl: './reglist.css',
  templateUrl: './reglist.html',
})
export class Reglist implements OnInit {
  regs: Registration[] = [];

  ngOnInit(): void {
    this.getRegs();
  }

  getRegs(): void {
    this.regService.getRegs().subscribe((regs) => {
      console.log('Regs:', regs);
      this.regs = regs;
    });
  }

  constructor(private regService: RegService) {}
}
