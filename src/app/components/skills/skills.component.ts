import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Category = 'front' | 'back' | 'tools';

interface Skill {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent implements AfterViewInit {
  categories: Record<Category, Skill[]> = {
    front: [
      { name: 'Angular', icon: 'assets/images/icons/angular_logo.svg' },
      { name: 'Tailwind', icon: 'assets/images/icons/tailwindcss_logo.svg' },
      { name: 'SCSS', icon: 'assets/images/icons/sass_logo.svg' },
      { name: 'GSAP', icon: 'assets/images/icons/gsap_logo.svg' },
      { name: 'Bootstrap', icon: 'assets/images/icons/bootstrap_logo.svg' },
    ],
    back: [
      { name: 'NodeJS', icon: 'assets/images/icons/nodejs_logo.svg' },
      { name: 'Mongo DB', icon: 'assets/images/icons/mongodb_logo.svg' },
      { name: 'SQL Server', icon: 'assets/images/icons/sqlserver_logo.svg' },
      { name: '.Net', icon: 'assets/images/icons/dotnet_logo.svg' },
      { name: 'Laravel', icon: 'assets/images/icons/laravel_logo.svg' },
    ],
    tools: [
      { name: 'Power BI', icon: 'assets/images/icons/powerbi_logo.svg' },
      { name: 'Docker', icon: 'assets/images/icons/docker_logo.svg' },
      { name: 'Git', icon: 'assets/images/icons/git_logo.svg' },
      { name: 'Qlik Sense', icon: 'assets/images/icons/qlik_logo.svg' },
      { name: 'Dremio', icon: 'assets/images/icons/dremio_logo.svg' },
    ],
  };

  private readonly categoryCodeMap: Record<Category, string> = {
    front: '<front-end/>',
    back: 'back-end_',
    tools: '// herramientas',
  };

  currentCategory: Category = 'front';
  displayedSkills: Skill[] = this.categories.front;
  private rotationInterval: any;

  ngAfterViewInit() {
    const elements = document.querySelectorAll('.skill-item');
    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
    );

    this.startRotation();
    this.animateTyping(this.categoryCodeMap[this.currentCategory]); // primer render
  }

  startRotation() {
    const categories: Category[] = Object.keys(this.categories) as Category[];
    let index = 0;

    setInterval(() => {
      index = (index + 1) % categories.length;
      this.changeCategory(categories[index]);
    }, 4000);
  }

  changeCategory(category: Category) {
    const oldElements = document.querySelectorAll('.skill-item');
    const titleEl = document.querySelector('.typing-text') as HTMLElement;

    // Animaciones suaves
    const enterAnimations = [
      { x: -30, y: 0, opacity: 0 },
      { x: 0, y: 20, opacity: 0 },
      { x: 30, y: 0, opacity: 0 },
      { x: 0, y: -20, opacity: 0 },
    ];
    const exitAnimations = [
      { x: 30, y: 0, opacity: 0 },
      { x: 0, y: -20, opacity: 0 },
      { x: -30, y: 0, opacity: 0 },
      { x: 0, y: 20, opacity: 0 },
    ];

    oldElements.forEach((el, i) => {
      const newSkill = this.categories[category][i];
      gsap.to(el, {
        ...exitAnimations[i % exitAnimations.length],
        duration: 0.4,
        delay: i * 0.1,
        ease: 'power2.in',
        onComplete: () => {
          const img = el.querySelector('img') as HTMLImageElement;
          if (img) img.src = newSkill.icon;

          gsap.fromTo(
            el,
            { ...enterAnimations[i % enterAnimations.length] },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: i * 0.1,
              ease: 'power2.out',
            }
          );
        },
      });
    });

    this.currentCategory = category;
    this.animateTyping(this.categoryCodeMap[category]);
  }

  /** ✨ Animación de escritura sincronizada con efecto de borrado */
  private animateTyping(newText: string) {
    const target = document.querySelector('.typing-text') as HTMLElement;
    if (!target) return;

    gsap.killTweensOf(target);
    const currentText = target.textContent || '';

    // Si ya hay texto, primero hacemos el efecto de borrado
    if (currentText.length > 0) {
      const chars = currentText.split('');
      chars.forEach((_, i) => {
        gsap.to(
          {},
          {
            delay: i * 0.03, // velocidad de borrado (más pequeña = más rápido)
            onComplete: () => {
              target.textContent = currentText.slice(0, -(i + 1));
            },
          }
        );
      });

      // Esperamos a que termine de borrar antes de escribir el nuevo texto
      gsap.delayedCall(chars.length * 0.03 + 0.2, () => {
        this.typeText(target, newText);
      });
    } else {
      this.typeText(target, newText);
    }
  }

  /** ✍️ Escribir texto carácter por carácter */
  private typeText(target: HTMLElement, text: string) {
    const chars = text.split('');
    chars.forEach((char, i) => {
      gsap.to(
        {},
        {
          delay: i * 0.07,
          onComplete: () => {
            target.textContent += char;
          },
        }
      );
    });
  }
}
