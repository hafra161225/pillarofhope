import { Component, OnInit, AfterViewInit, OnDestroy, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink],
  encapsulation: ViewEncapsulation.None
})
export class HeroComponent  implements OnInit, AfterViewInit, OnDestroy {
  swiper?: Swiper;

  slides = [
    {
      title: 'Caring for the Elderly',
      subtitle: 'Support & Compassion Every Day',
      description: 'At Pillar of Hope, we provide daily care and emotional support to ensure every elderly person lives with dignity and comfort.',
      image: 'assets/cover1.webp', // Replace with actual NGO hero image
      ctaText: 'Learn More',
      ctaLink: '/about'
    },
    {
      title: 'Health & Wellness Programs',
      subtitle: 'Medical Care & Nutrition',
      description: 'Our health and wellness programs offer medical checkups, nutritious meals, and guidance to improve the quality of life for seniors in our community.',
      image: 'assets/cover2.webp',
      ctaText: 'See Programs',
      ctaLink: '/programs'
    },
    {
      title: 'Join Our Community',
      subtitle: 'Volunteer & Make a Difference',
      description: 'Become a volunteer and help us create meaningful connections, provide companionship, and bring joy to the lives of elderly people.',
      image: 'assets/cover3.webp',
      ctaText: 'Get Involved',
      ctaLink: '/volunteer'
    }
  ];

  ngOnInit() {}

  ngAfterViewInit() {
    this.initializeSwiper();
  }

  ngOnDestroy() {
    if (this.swiper) {
      this.swiper.destroy();
    }
  }

  private initializeSwiper() {
    this.swiper = new Swiper('.hero-swiper', {
      modules: [Navigation, Pagination, Autoplay],
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
  }

}
