import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about.page').then( m => m.AboutPage)
  },
  {
    path: 'our-programs',
    loadComponent: () => import('./our-programs/our-programs.page').then( m => m.OurProgramsPage)
  },
  {
    path: 'donate',
    loadComponent: () => import('./donate/donate.page').then( m => m.DonatePage)
  },
  {
    path: 'volunteer',
    loadComponent: () => import('./volunteer/volunteer.page').then( m => m.VolunteerPage)
  },
  {
    path: 'stories',
    loadComponent: () => import('./stories/stories.page').then( m => m.StoriesPage)
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact/contact.page').then( m => m.ContactPage)
  },
];
