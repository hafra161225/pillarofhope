import { Component, OnInit, AfterViewInit, OnDestroy, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Swiper from 'swiper';
import { IonImg } from '@ionic/angular/standalone';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

@Component({
  selector: 'app-our-mission',
  templateUrl: './our-mission.component.html',
  styleUrls: ['./our-mission.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, IonImg],
  encapsulation: ViewEncapsulation.None
})
export class OurMissionComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
