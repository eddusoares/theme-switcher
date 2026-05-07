import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-theme-card',
  imports: [],
  templateUrl: './theme-card.html',
  styleUrl: './theme-card.css',
})
export class ThemeCardComponent {

  readonly theme = input<string>('light');
  readonly themeChange = output<void>();

  getThemeFromLocalStorage(): string {
    return localStorage.getItem('theme') ?? 'not found';
  }
}
