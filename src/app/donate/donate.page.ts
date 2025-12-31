import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import { PageHeroComponent } from '../components/page-hero/page-hero.component';
import { PageDonateComponent } from '../components/page-donate/page-donate.component';
import { FooterComponent } from '../components/footer/footer.component';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';


@Component({
  selector: 'app-donate',
  templateUrl: './donate.page.html',
  styleUrls: ['./donate.page.scss'],
  standalone: true,
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,  
    HeaderComponent, IonIcon, PageHeroComponent,
    FooterComponent, PageDonateComponent
  ],
  encapsulation: ViewEncapsulation.None,
})
export class DonatePage implements OnInit {

  constructor() {
    addIcons(allIcons);
   }

  ngOnInit() {
  }

}
