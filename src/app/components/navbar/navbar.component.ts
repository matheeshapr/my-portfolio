import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router'; // මේ දෙක විතරක් ගන්න
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule], // මෙතනට ඒ දෙක දාන්න
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent { }