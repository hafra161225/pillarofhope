import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonImg } from '@ionic/angular/standalone';

@Component({
  selector: 'app-page-stories',
  templateUrl: './page-stories.component.html',
  styleUrls: ['./page-stories.component.scss'],
  standalone: true,
  imports: [CommonModule, IonImg],
})
export class PageStoriesComponent {

  constructor() { }

  ngOnInit() {}
  stories = [
    {
      title: 'Joyful Moments in Our Program',
      description: 'Our seniors enjoy weekly activities, from arts and crafts to storytelling sessions.',
      image: 'assets/cover1.webp'
    },
    {
      title: 'Volunteers Bringing Smiles',
      description: 'Dedicated volunteers help with meals, companionship, and health check-ins.',
      image: 'assets/cover2.webp'
    },
    {
      title: 'Support That Changes Lives',
      description: 'Donations have enabled us to improve facilities and provide essential services.',
      image: 'assets/cover3.webp'
    }
  ];

}
