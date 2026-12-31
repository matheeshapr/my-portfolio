import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
<<<<<<< HEAD
=======
  words = 'I like taking messy workflows—from POS systems and dashboards to AI-assisted tools—and turning them into dependable software. I’m comfortable moving across UI implementation, REST APIs, and relational/document databases so features ship cleanly without unnecessary complexity.'.split(' ');
  services = [
    ['Frontend development', 'Responsive interfaces with Angular, React, Bootstrap and Tailwind CSS.'],
    ['Backend and REST APIs', 'Services with Java Spring Boot, Node.js and Express.'],
    ['Database design', 'PostgreSQL, MySQL and MongoDB data models.'],
    ['UI design', 'Screens and layouts planned in Figma.']
  ];
>>>>>>> 9f32e8a (refactor About component; update HTML structure and add skills data for improved presentation)
  skills = [
    { group: 'Languages', items: ['Java', 'JavaScript', 'TypeScript'] },
    { group: 'Frontend', items: ['Angular', 'React', 'Bootstrap 5', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Spring Boot', 'Node.js', 'Express', 'REST APIs'] },
    { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
    { group: 'Tools', items: ['Git and GitHub', 'Postman', 'IntelliJ IDEA', 'Figma'] }
  ];
}
