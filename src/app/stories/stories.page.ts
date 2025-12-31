import { Component, OnInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon } from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import { PageHeroComponent } from '../components/page-hero/page-hero.component';
import { PageStoriesComponent } from '../components/page-stories/page-stories.component';
import { FooterComponent } from '../components/footer/footer.component';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

@Component({
  selector: 'app-stories',
  templateUrl: './stories.page.html',
  styleUrls: ['./stories.page.scss'],
  standalone: true,
  schemas: [ CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,  
    HeaderComponent, IonIcon, PageHeroComponent,
    FooterComponent, PageStoriesComponent
  ],
  encapsulation: ViewEncapsulation.None,
})
export class StoriesPage implements OnInit {

  constructor() {
    addIcons(allIcons);
  }
  ngOnInit() {
  }

}
