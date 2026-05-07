import { Component, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeCardComponent } from './components/theme-card/theme-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ThemeCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
constructor() {
  effect(()=>{
    localStorage.setItem('theme',this.theme());
    document.body.className = this.theme();
  })
}

  protected readonly title = signal('theme-switcher');
  readonly theme = signal(localStorage.getItem('theme') ?? 'light');

  toggleTheme() {
    this.theme() === 'light' ? this.theme.set('dark') : this.theme.set('light'); 
  }
}

