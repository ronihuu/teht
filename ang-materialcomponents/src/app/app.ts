import { Component, signal } from '@angular/core';
import { NavigationComponent } from './navigation/navigation.component';

@Component({
  imports: [NavigationComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ang-materialcomponents');
}
