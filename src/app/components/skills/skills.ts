import {
  AfterViewInit,
  Component,
  ElementRef,
  QueryList,
  ViewChildren
} from '@angular/core';

interface BookPage {
  flipped: boolean;
  zIndex: number;
  transform: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.html',
  styleUrls: ['./skills.css']
})
export class SkillsComponent implements AfterViewInit {

  @ViewChildren('pageElement')
  pageElements!: QueryList<ElementRef<HTMLDivElement>>;

  isAnimating = false;

  pages: BookPage[] = [];

  constructor() {

    for (let i = 0; i < 4; i++) {
      this.pages.push({
        flipped: false,
        zIndex: 4 - i,
        transform: 'rotateY(0deg)'
      });
    }

  }

  ngAfterViewInit(): void {

    this.pageElements.forEach((pageRef, index) => {

      pageRef.nativeElement.addEventListener('transitionend', () => {

        if (this.pages[index].flipped) {
          this.pages[index].zIndex = index;
        } else {
          this.pages[index].zIndex = this.pages.length - index;
        }

        this.isAnimating = false;

      });

    });

  }

  flipPage(index: number): void {

    if (this.isAnimating) {
      return;
    }

    this.isAnimating = true;

    const page = this.pages[index];

    if (!page.flipped) {

      page.transform = 'rotateY(-180deg)';
      page.flipped = true;

    } else {

      page.transform = 'rotateY(0deg)';
      page.flipped = false;

      // Pendant le retour, la page passe temporairement au-dessus
      page.zIndex = this.pages.length + index;

    }

  }
  goToProject(id: string): void {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}

}