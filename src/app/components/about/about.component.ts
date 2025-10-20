import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';
import { FadeTranslateDirective } from '../../directives/fade-translate.directive';
import { gsap } from 'gsap';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [AnimateOnScrollDirective, CommonModule, FadeTranslateDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements AfterViewInit {
  menuOpen = false;

  ngAfterViewInit(): void {
    const colores = ['#e24021', '#a53f2b', '#E75A4C'];
    const pathIds = ['borde-rojo', 'borde-cafe', 'borde-claro'];

    const tl = gsap.timeline({ repeat: -1 }); // Crea un timeline que se repetirá infinitamente

    pathIds.forEach((pathId, index) => {
      const path = document.querySelector(`#${pathId}`) as SVGPathElement;
      const length = path.getTotalLength();
      const color = colores[index];

      // 1. Configuración inicial del trazo (oculto)
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
        stroke: color, // Establece el color correcto antes de cada animación
      });

      // 2. Animación de "dibujo"
      tl.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power1.inOut',
      });

      /*
      if(pathId === 'borde-claro'){
        //3. Animación de "borrado" o "desaparición"
        tl.to(path, {
          strokeDashoffset: length,
          duration: 1,
          ease: 'power1.out',
        });
      }*/
    });
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  downloadCV(lang: string) {
    let filePath = '';
    if (lang === 'es') {
      filePath = 'assets/docs/JesusCruzMorales_FullStack_BI_ES.pdf';
    } else {
      filePath = 'assets/docs/JesusCruzMorales_FullStack_BI_EN.pdf';
    }
    window.open(filePath, '_blank');
    this.menuOpen = false;
  }
}
