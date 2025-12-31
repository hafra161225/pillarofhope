import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import { PageHeroComponent } from '../components/page-hero/page-hero.component';
import { AboutUsComponent } from '../components/about-us/about-us.component';
import { FooterComponent } from '../components/footer/footer.component';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true,
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,  
    HeaderComponent, IonIcon, PageHeroComponent,
    FooterComponent, AboutUsComponent
  ],
  encapsulation: ViewEncapsulation.None,
})
export class AboutPage implements OnInit {

  constructor() { 
    addIcons(allIcons);
  }

  ngOnInit() {
  }

}
