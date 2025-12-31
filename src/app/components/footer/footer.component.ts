import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon, IonImg } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    RouterLink, RouterLinkActive, IonIcon, IonImg,
    CommonModule
  ],
  encapsulation: ViewEncapsulation.None
})
export class FooterComponent  implements OnInit {

  constructor() {
    addIcons(allIcons);
   }

  ngOnInit() {}

}
