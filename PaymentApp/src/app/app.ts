import { Component, signal } from '@angular/core';

// Definirea componentei rădăcină a aplicației
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false
})
export class App {
  protected readonly title = signal('PaymentApp');
}
