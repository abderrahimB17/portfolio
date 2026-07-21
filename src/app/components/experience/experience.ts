import { Component } from '@angular/core';

interface Experience {

  id: number;
  title: string;
  company: string;
  description: string;
  icon: string;

}

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.html',
  styleUrls: ['./experience.css']
})
export class ExperienceComponent {

  experiences: Experience[] = [

    {
      id: 1,

      title: 'Software Development',

      company: 'sss',

      description:
        'gestion de .....',

      icon: 'experience/1.png'
    },

    {
      id: 2,

      title: 'Web Development Internship',

      company: 'pppppp',

      description:
        'tickeets....',

      icon: 'experience/2.png'
    },

    {
      id: 3,

      title: 'Academic Internship (PFA) ',

      company: 'ccccc',

      description:
        'g.......',

      icon: 'experience/2.png'
    },

    {
      id: 4,

      title: 'Software Development Internship',

      company: 'nnn',

      description:
        'dddddd',

      icon: 'experience/1.png'
    }

  ];

}