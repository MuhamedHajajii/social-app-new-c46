import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
// class >> Component

/**
 * decorator
 * decorator factory
 *
 * class
 * parameters
 * properties
 * methods
 */

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  userInput: string = '';
  calcLength: number = 0;
  userTyping($event: KeyboardEvent): void {
    this.calcLength = this.userInput.length / 200;
    this.userInput = ($event.target as HTMLInputElement).value;
  }
}
