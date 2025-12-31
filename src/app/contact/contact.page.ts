import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import { PageHeroComponent } from '../components/page-hero/page-hero.component';
import { ContactUsComponent } from '../components/contact-us/contact-us.component';
import { FooterComponent } from '../components/footer/footer.component';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.page.html',
  styleUrls: ['./contact.page.scss'],
  standalone: true,
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,  
    HeaderComponent, IonIcon, PageHeroComponent,
    FooterComponent, ContactUsComponent
  ],
  encapsulation: ViewEncapsulation.None,
})
export class ContactPage implements OnInit {

  constructor() {
    addIcons(allIcons);
   }

  ngOnInit() {
  }

}
