import { Component, signal } from '@angular/core';
import { globalModules } from '../globalmodules';

@Component({
  imports: [globalModules],
  selector: 'app-page1',
  styleUrl: './page1.css',
  templateUrl: './page1.html',
})
export class Page1 {
  readonly panelOpenState = signal(false);
}
