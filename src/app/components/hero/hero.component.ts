import {
  AfterViewInit,
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { FadeTranslateDirective } from '../../directives/fade-translate.directive';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [FadeTranslateDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements AfterViewInit {
  @ViewChild('heroContent') heroContent!: ElementRef;
  @ViewChild('heroTitle') heroTitle!: ElementRef;
  @ViewChildren('heroDesc') heroDesc!: QueryList<ElementRef>;
  @ViewChild('heroButtons') heroButtons!: ElementRef;

  ngAfterViewInit() {
    // Fade-in del contenedor principal
    gsap.from(this.heroContent.nativeElement, {
      opacity: 0,
      duration: 0.6,
      ease: 'power1.out',
    });

    const tl = gsap.timeline();

    // Títulos con stagger
    gsap.set(this.heroTitle.nativeElement, { opacity: 1 });
    tl.from(this.heroTitle.nativeElement.children, {
      x: -100,
      opacity: 0,
      duration: 1,
      stagger: 0.3,
      ease: 'power3.out',
    });

    // 🎬 Animación tipo sticker para cada heroDesc
    this.heroDesc.forEach((desc, index) => {
      tl.from(
        desc.nativeElement,
        {
          y: -50,
          scale: 0.5,
          rotation: gsap.utils.random(-15, 15), // ángulo aleatorio
          opacity: 0,
          duration: 0.9,
          ease: 'elastic.out(1, 0.5)',
        },
        index === 0 ? '+=0.3' : '-=0.3' // el segundo se solapa un poco
      );
    });

    // Botones
    tl.from(
      this.heroButtons.nativeElement.children,
      {
        x: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
      },
      '-=0.5'
    ).to(this.heroButtons.nativeElement.children, {
      y: '-=3',
      repeat: 1,
      yoyo: true,
      duration: 0.3,
      ease: 'power1.inOut',
      invalidateOnRefresh: true
    });
  }

  scrollToSection(sectionId: string) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
