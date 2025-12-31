import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-page-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page-hero.component.html',
  styleUrls: ['./page-hero.component.scss'],
})
export class PageHeroComponent {
  @Input() title!: string;
  @Input() subtitle?: string;
  @Input() background: string = 'assets/cover1.webp';

  constructor() { }

  ngOnInit() {}

}
