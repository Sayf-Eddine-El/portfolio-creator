import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-landing-page');
  isToolOpen: boolean = false;


  launchTool() {
    console.log("Button clicked!");
    this.isToolOpen = true;
    window.scrollTo(0, 0);
  }

  goHome() {
    this.isToolOpen = false;
  }
}
