import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-pages-header',
  imports: [],
  templateUrl: './pages-header.html',
  styleUrl: './pages-header.css',
})
export class PagesHeader {
  @Input({ required: true }) title = '';
  @Input({ required: true }) cssClasses = '';
}
