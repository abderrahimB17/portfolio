import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface NavItem {
  text: string;
  icon: string;
  link: string;
  cssClass: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {

  navItems: NavItem[] = [
    {
      text: 'Home',
      icon: '🏠',
      link: '/',
      cssClass: 'home'
    },
    {
      text: 'About',
      icon: '👤',
      link: '/about',
      cssClass: 'about'
    },
    {
      text: 'Services',
      icon: '⚙️',
      link: '/services',
      cssClass: 'service'
    },
    {
      text: 'Contact',
      icon: '✉️',
      link: '/contact',
      cssClass: 'contact'
    }
  ];

}