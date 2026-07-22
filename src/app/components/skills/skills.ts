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
   showContactInfo = false;

contactInfo = {
  email: 'abderrahimbaazizi17@gmail.com',
  phone: '+212 6 19 40 67 45',
};

toggleContact(event: Event): void {
  event.stopPropagation();
  this.showContactInfo = !this.showContactInfo;
}
  @ViewChildren('pageElement')
  pageElements!: QueryList<ElementRef<HTMLDivElement>>;

  isAnimating = false;

  readonly pages: BookPage[] = [];

  private readonly totalPages = 4;
  private readonly flipDelay = 350; // délai entre chaque page tournée (ms)

  constructor() {
    for (let i = 0; i < this.totalPages; i++) {
      this.pages.push({
        flipped: false,
        zIndex: this.totalPages - i,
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

  /** Flip une seule page (comportement d'origine, au clic sur la page). */
  flipPage(index: number): void {
    if (this.isAnimating) {
      return;
    }
    this.setPageFlipped(index, !this.pages[index].flipped);
  }

  private setPageFlipped(index: number, flipped: boolean): void {
    this.isAnimating = true;
    const page = this.pages[index];

    if (flipped) {
      page.transform = 'rotateY(-180deg)';
      page.flipped = true;
    } else {
      page.transform = 'rotateY(0deg)';
      page.flipped = false;
      page.zIndex = this.pages.length + index;
    }
  }

  /**
   * Tourne réellement les pages une par une jusqu'à atteindre `target`,
   * comme si on feuilletait le livre (au lieu de sauter directement).
   */
  flipToPage(target: number, event?: Event): void {
    event?.stopPropagation();

    const indexesToFlip: number[] = [];

    for (let i = 0; i < this.pages.length; i++) {
      const shouldBeFlipped = i < target;
      if (this.pages[i].flipped !== shouldBeFlipped) {
        indexesToFlip.push(i);
      }
    }

    this.flipSequentially(indexesToFlip, 0, target);
  }

  private flipSequentially(indexes: number[], step: number, target: number): void {
    if (step >= indexes.length) {
      return;
    }

    const i = indexes[step];
    const shouldBeFlipped = i < target;

    this.setPageFlipped(i, shouldBeFlipped);

    setTimeout(() => {
      this.flipSequentially(indexes, step + 1, target);
    }, this.flipDelay);
  }

  /** Gestion clavier pour l'accessibilité (Entrée / Espace) sur les pages. */
  onPageKeydown(event: KeyboardEvent, index: number): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.flipPage(index);
    }
  }

  /** Redirige/scroll vers un projet précis selon son id. */
  goToProject(id: string, event: Event): void {
  event.stopPropagation();
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}
}