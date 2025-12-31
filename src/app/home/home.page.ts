import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import { HeroComponent } from '../components/hero/hero.component';
import { OurMissionComponent } from '../components/our-mission/our-mission.component';
import { FooterComponent } from '../components/footer/footer.component';
import { OurProgramsComponent } from '../components/our-programs/our-programs.component';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    HeaderComponent, IonIcon, HeroComponent, OurMissionComponent,
    FooterComponent, OurProgramsComponent
  ],
  encapsulation: ViewEncapsulation.None,
})
export class HomePage {
  constructor() {
    addIcons(allIcons);
  }
  ngOnInit() {}
}
