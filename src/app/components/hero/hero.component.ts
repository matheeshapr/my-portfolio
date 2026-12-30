import { Component } from '@angular/core';
import { SITE } from '../../site';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  site = SITE;
  // x and y are percentages inside the hero stage, kept clear of the centre
  icons = [
    ['java', 4, 22], ['spring', 17, 6], ['angular', 25, 36], ['typescript', 10, 54],
    ['javascript', 23, 72], ['html5', 3, 80], ['postgresql', 70, 8], ['mysql', 85, 24],
    ['bootstrap', 71, 40], ['tailwindcss', 89, 56], ['git', 72, 70], ['figma', 87, 82]
  ].map(([name, x, y], i) => ({
    name, x, y, delay: -i * 0.7,
    cls: `devicon-${name}-${name === 'tailwindcss' || name === 'spring' ? 'original' : 'plain'} colored`
  }));
}
