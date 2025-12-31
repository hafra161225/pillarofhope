import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonImg } from '@ionic/angular/standalone';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss'],
  standalone: true,
  imports: [CommonModule, IonImg],
})
export class AboutUsComponent {

  constructor() { }

  ngOnInit() {}

}
