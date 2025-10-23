import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkActive, RouterLink } from '@angular/router';

@Component({
  selector: 'app-mobile',
  imports: [RouterOutlet, RouterLinkActive, RouterLink],
  templateUrl: './mobile.html',
  styleUrl: './mobile.css',
})
export class Mobile {}
