import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonInput, IonTextarea } from '@ionic/angular/standalone';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
  standalone: true,
  imports: [CommonModule, IonInput, IonTextarea],
})
export class ContactUsComponent {

  constructor() { }
  
  submitForm(event: Event) {
    event.preventDefault();
    alert('Thank you! Your message has been submitted.');
    // You can later integrate email or backend API here
  }

}
