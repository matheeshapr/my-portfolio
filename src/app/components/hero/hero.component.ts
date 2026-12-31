import { Component } from '@angular/core';
import { SITE } from '../../site';

@Component({ selector: 'app-hero', templateUrl: './hero.component.html' })
export class HeroComponent {
  site = SITE;
}
