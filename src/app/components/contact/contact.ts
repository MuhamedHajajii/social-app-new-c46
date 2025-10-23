import { Component, HostListener, inject } from '@angular/core';
import { CanDeactivateFn, Router } from '@angular/router';
import { CanComponentDeActivate, canDeactivatedGuard } from '../guards/can-deactivated-guard';
import { Observable } from 'rxjs';
import { PagesHeader } from '../pages-header/pages-header';

@Component({
  selector: 'app-contact',
  imports: [PagesHeader],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements CanComponentDeActivate {
  changedSaved = true;

  private readonly router = inject(Router);

  saveChange(): void {
    this.changedSaved = true;
    this.router.navigate(['home']);
  }

  // @HostListener('window:beforeunload', ['$event'])
  // onBeforeUnload(event: Event) {
  //   if (!this.changedSaved) {
  //     event.preventDefault();
  //     event.returnValue = false;
  //   }
  // }

  canDeactivate(): Observable<boolean> | Promise<boolean> | boolean {
    if (!this.changedSaved) {
      return confirm('Are you sure you want to leave?');
    } else {
      return true;
    }
  }
}
