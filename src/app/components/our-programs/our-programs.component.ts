import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonImg } from '@ionic/angular/standalone';

@Component({
  selector: 'app-our-programss',
  templateUrl: './our-programs.component.html',
  styleUrls: ['./our-programs.component.scss'],
  standalone: true,
  imports: [CommonModule, IonImg],
})
export class OurProgramsComponent {

 programs = [
    {
      title: 'Daily Elderly Care',
      description: 'Providing daily assistance and companionship to ensure seniors live with dignity.',
      image: 'assets/cover1.webp'
    },
    {
      title: 'Health & Wellness',
      description: 'Regular medical checkups, nutritious meals, and wellness guidance.',
      image: 'assets/cover2.webp'
    },
    {
      title: 'Social Engagement',
      description: 'Activities, clubs, and events that foster community and happiness.',
      image: 'assets/cover3.webp'
    },
    {
      title: 'Volunteer Programs',
      description: 'Opportunities to get involved and make a positive impact in seniors’ lives.',
      image: 'assets/cover1.webp'
    }
  ];

}
