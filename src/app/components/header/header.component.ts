import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon, IonImg } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    RouterLink, RouterLinkActive, IonIcon, IonImg,
    CommonModule
  ],
  encapsulation: ViewEncapsulation.None,
})
export class HeaderComponent  implements OnInit {
  isMobileMenuOpen = false;

  constructor() {
      addIcons(allIcons);
   }

  ngOnInit() {}
  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }
}
