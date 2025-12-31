import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import { PageHeroComponent } from '../components/page-hero/page-hero.component';
import { FooterComponent } from '../components/footer/footer.component';
import { OurProgramsComponent } from '../components/our-programs/our-programs.component';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-our-programs',
  templateUrl: './our-programs.page.html',
  styleUrls: ['./our-programs.page.scss'],
  standalone: true,
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,  
    HeaderComponent, IonIcon, PageHeroComponent,
    FooterComponent, OurProgramsComponent
  ],
  encapsulation: ViewEncapsulation.None,
})
export class OurProgramsPage implements OnInit {

  constructor() { 
    addIcons(allIcons);
  }

  ngOnInit() {
  }

}
