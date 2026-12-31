import { Component, DestroyRef, ElementRef, NgZone, afterNextRender, inject } from '@angular/core';
import { initAnimations } from './animations';

import { NavbarComponent } from "./components/navbar/navbar.component";
import { HeroComponent } from "./components/hero/hero.component";
import { AboutComponent } from "./components/about/about.component";
import { ProjectsComponent } from "./components/projects/projects.component";
import { ContactComponent } from "./components/contact/contact.component";

@Component({
  selector: 'app-root',
  imports: [NavbarComponent, HeroComponent, AboutComponent, ProjectsComponent, ContactComponent],
  templateUrl: './app.component.html',
  host: { '(click)': 'jump($event)' },
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-portfolio';
  // icons shown in the sliding bar above "About me"
  stack = [
    ['Java', 'devicon-java-plain'], ['Spring Boot', 'devicon-spring-original'], ['Angular', 'devicon-angular-plain'],
    ['React', 'devicon-react-original'], ['TypeScript', 'devicon-typescript-plain'], ['JavaScript', 'devicon-javascript-plain'],
    ['Node.js', 'devicon-nodejs-plain'], ['PostgreSQL', 'devicon-postgresql-plain'], ['MySQL', 'devicon-mysql-plain'],
    ['MongoDB', 'devicon-mongodb-plain'], ['Tailwind CSS', 'devicon-tailwindcss-original'], ['Bootstrap', 'devicon-bootstrap-plain']
  ].map(([name, icon]) => ({ name, icon }));

  // menu and button links jump straight to their section
  jump(event: MouseEvent) {
    const link = (event.target as Element).closest('a[href^="#"]');
    const target = link && document.getElementById(link.getAttribute('href')!.slice(1));
    if (!target) return;
    event.preventDefault();
    const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - offset, behavior: 'instant' });
  }

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    const zone = inject(NgZone);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => zone.runOutsideAngular(() => {
      const root = host.nativeElement;
      destroyRef.onDestroy(initAnimations(root));
      // the 3D library is loaded separately so the page appears quickly
      let stop: (() => void) | undefined, gone = false;
      const canvas = root.querySelector<HTMLCanvasElement>('canvas.shapes')!;
      const near = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import('./scene').then(m => { if (!gone) stop = m.initShapes(canvas); });
      }, { rootMargin: '600px' });
      near.observe(canvas);
      destroyRef.onDestroy(() => { gone = true; near.disconnect(); stop?.(); });
    }));
  }
}
