import { Component } from '@angular/core';
import { SITE } from '../../site';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  host: { style: 'display: contents' }
})
export class NavbarComponent {
  open = false;
  site = SITE;
}
