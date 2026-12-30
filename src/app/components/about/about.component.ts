import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  skills = [
    { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript'] },
    { group: 'Frontend', items: ['Angular', 'React', 'Bootstrap 5', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Spring Boot', 'Node.js', 'Express', 'REST APIs'] },
    { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
    { group: 'Tools', items: ['Git and GitHub', 'Postman', 'IntelliJ IDEA', 'Figma'] }
  ];
}
