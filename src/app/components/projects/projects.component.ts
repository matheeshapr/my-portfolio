import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects = [
    { name: 'MaluMart', type: 'Seafood POS and online store', image: 'malumart.webp', tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
      text: 'In-store cashier POS and online seafood ordering in one system, with role-based access, transaction-safe stock updates, order tracking, barcode scanning and printable receipts.',
      links: [{ label: 'Frontend', url: 'https://github.com/matheeshapr/malu_mart_pos_system_frontend' }, { label: 'Backend', url: 'https://github.com/matheeshapr/malu_mart_pos_system_backend' }] },
    { name: 'NovaRide', type: 'Car rental management', image: 'novaride.webp', tech: ['Angular 18', 'Spring Boot', 'PostgreSQL', 'Bootstrap 5'],
      text: 'Customers book vehicles by date, while admins manage the fleet with Chart.js analytics and polling notifications for pending bookings.',
      links: [{ label: 'Frontend', url: 'https://github.com/matheeshapr/Car-Rental-Manegment-System-FE' }, { label: 'Backend', url: 'https://github.com/matheeshapr/Car-Rental-Manegment-System-BE' }] },
    { name: 'UniGig', type: 'Freelance marketplace', image: 'unigig.webp', tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Framer Motion'],
      text: 'A marketplace for Sri Lankan university students to publish gigs and hire peers, with JWT authentication, an order state flow and payment-gated file unlocking.',
      links: [{ label: 'Frontend', url: 'https://github.com/matheeshapr/unigig-frontend' }, { label: 'Backend', url: 'https://github.com/matheeshapr/unigig-backend' }] },
    { name: 'IBS Pro', type: 'Interview booking system', image: 'ibs.webp', tech: ['Angular', 'Spring Boot', 'Spring Security', 'MySQL'],
      text: 'Candidates and interviewers manage availability, book time slots and record feedback, with role-based access that helps avoid scheduling conflicts.',
      links: [{ label: 'Frontend', url: 'https://github.com/matheeshapr/ibs-frontend' }, { label: 'Backend', url: 'https://github.com/matheeshapr/ibs_backend' }] }
  ];

  others = [
    { name: 'Burger Shop', tech: 'Angular · Spring Boot · MySQL', text: 'Online food ordering with a live cart.', url: 'https://github.com/matheeshapr/burger-shop-frontend' },
    { name: 'Readgo Library', tech: 'JavaFX · MySQL', text: 'Desktop library management system.', url: 'https://github.com/matheeshapr/Readgo_Management_System' },
    { name: 'Weather Website', tech: 'JavaScript · HTML · CSS', text: 'Location-based weather forecasts.', url: 'https://github.com/matheeshapr/weather' },
    { name: 'Quiz Master', tech: 'HTML · CSS · JavaScript', text: 'Browser quiz with score tracking.', url: '' }
  ];
}
