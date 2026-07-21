import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faFileLines } from '@fortawesome/free-solid-svg-icons';

import { faFilePdf } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FontAwesomeModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css']
})
export class FooterComponent {

  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faFile = faFileLines;
  faPdf = faFilePdf;
  
  developerName = 'Abderrahim Baazizi';

  currentYear = new Date().getFullYear();

  email = 'abderrahim.baazizi@gmail.com';

  github = 'https://github.com/abderrahimB17';

  linkedin = 'https://www.linkedin.com/in/abderrahim-baazizi-016584335/';

  cv = 'cv/Abderrahim_Baazizi_CV.pdf';

  contactTitle = 'Ready to take your';

  contactHighlight = 'digital presence';

  contactTitleEnd = 'to the next level?';

  description =
    "Contact me today and let's discuss how I can help bring your ideas to life with modern web solutions.";

}
