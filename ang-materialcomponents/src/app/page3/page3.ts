import { Component, inject, signal } from '@angular/core';
import { globalModules } from '../globalmodules';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [globalModules, ReactiveFormsModule],
  selector: 'app-page3',
  styleUrl: './page3.css',
  templateUrl: './page3.html',
})
export class Page3 {
  private _formBuilder = inject(FormBuilder);

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });

  isLinear = signal(false);
}
