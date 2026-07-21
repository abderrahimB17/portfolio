import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import {SkillsComponent} from './components/skills/skills';
import {ProjectsComponent} from './components/projects/projects'
import {ExperienceComponent} from './components/experience/experience'
import {FooterComponent} from './components/footer/footer'
@Component({
  selector: 'app-root',
  standalone: true,
 imports: [HeaderComponent, HeroComponent,SkillsComponent,ProjectsComponent,ExperienceComponent,FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}
