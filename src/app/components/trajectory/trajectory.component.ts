import { AfterViewInit, Component } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-trajectory',
  standalone: true,
  imports: [],
  templateUrl: './trajectory.component.html',
  styleUrl: './trajectory.component.scss'
})
export class TrajectoryComponent {
  ngAfterViewInit() {
    const cards = gsap.utils.toArray('.card');

    cards.forEach((card: any, i) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    });

    /*
    cards.forEach((card: any, i) => {
      gsap.from(card, {
        x: i % 2 === 0 ? -50 : 50, // alterna izquierda/derecha
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        delay: i * 0.1 // leve escalonamiento
      });
    });*/
  }
}
