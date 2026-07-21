import { Component } from '@angular/core';

interface Project {

  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;

}

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})
export class ProjectsComponent {

  projects: Project[] = [

    {
      id: 1,

      title: ' Platform',

      description:
        'Development of a modern .........',

      image: 'assets/projects/f.png',

      technologies: [
        'projects/java-logo-svgrepo-com.svg',
        'projects/spring-icon-svgrepo-com.svg',
        'projects/mysql-svgrepo-com.svg',
        'projects/angular-svgrepo-com.svg'
      ],

      link: 'https://github.com/yourusername'
    },

    {
      id: 2,

      title: ' Management Platform',

      description:
        'Migration and enhancement of',

      image: 'assets/projects/rh-management.png',

      technologies: [
        'projects/html-5-svgrepo-com.svg',
        'projects/css-3-svgrepo-com.svg',
        'projects/javascript-svgrepo-com.svg',
        'projects/php-svgrepo-com.svg',
        'projects/mysql-svgrepo-com.svg'
      ],

      link: 'https://github.com/yourusername'
    },

    {
      id: 3,

      title: 'Personal Portfolio',

      description:
        'Interactive portfolio developed with Angular featuring animations, responsive design and modern UI.',

      image: 'assets/projects/portfolio.png',

      technologies: [
        'projects/html-5-svgrepo-com.svg',
        'projects/css-3-svgrepo-com.svg',
        'projects/javascript-svgrepo-com.svg',
        'projects/angular-svgrepo-com.svg'
      ],

      link: 'https://github.com/yourusername/portfolio'
    },

    {
      id: 4,

      title: 'Student Management System',

      description:
        'Web application for managing students, departments, courses and grades using Java and Spring Boot.',

      image: 'assets/projects/student-management.png',

      technologies: [
        'projects/java-logo-svgrepo-com.svg',
        'projects/spring-icon-svgrepo-com.svg',
        'projects/mysql-svgrepo-com.svg',
        'projects/angular-svgrepo-com.svg'
      ],

      link: 'https://github.com/yourusername/student-management'
    }

  ];

}
