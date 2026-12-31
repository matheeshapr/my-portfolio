import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects = [
    { name: 'MaluMart', type: 'Seafood POS and online store', image: 'malumart.webp', tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
      problem: 'Separate in-store billing and online orders caused stock mismatches and poor delivery visibility.',
      role: 'Built the React POS and storefront, role-based order management, customer order tracking and transactional Express/PostgreSQL endpoints.',
      challenge: 'Prevented overselling with atomic stock deductions on payment confirmation, while keeping fulfilment statuses in sync.',
      text: 'In-store cashier POS and online seafood ordering in one system, with role-based access, transaction-safe stock updates, order tracking, barcode scanning and printable receipts.',
      links: [{ label: 'Frontend', url: 'https://github.com/matheeshapr/malu_mart_pos_system_frontend' }, { label: 'Backend', url: 'https://github.com/matheeshapr/malu_mart_pos_system_backend' }] },
    { name: 'NovaRide', type: 'Car rental management', image: 'novaride.webp', tech: ['Angular', 'Spring Boot', 'PostgreSQL', 'Bootstrap 5'],
      problem: 'Admins and customers needed bookings, fleet availability and records tracked without delays.',
      role: 'Built Spring Boot REST APIs with JPA/PostgreSQL and Angular 18 screens for authentication, profiles, fleet CRUD and bookings.',
      challenge: 'Kept pending-booking badges current with RxJS polling, removed duplicate service logic and guarded Chart.js rendering for SSR.',
      text: 'Customers book vehicles by date, while admins manage the fleet, update booking status and handle payments and returns.',
      links: [{ label: 'Frontend', url: 'https://github.com/matheeshapr/Car-Rental-Manegment-System-FE' }, { label: 'Backend', url: 'https://github.com/matheeshapr/Car-Rental-Manegment-System-BE' }] },
    { name: 'UniGig', type: 'Freelance marketplace', image: 'unigig.webp', tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Framer Motion'],
      problem: 'Sri Lankan university students lacked one place to offer skills or hire peers, with clear tracking and payment-safe delivery.',
      role: 'Built the React frontend, Axios service layer, JWT authentication and Express REST APIs backed by MongoDB models.',
      challenge: 'Replaced tangled single-page state with dual roles, an IN_PROGRESS → DELIVERED → COMPLETED order flow and payment-gated file unlocking.',
      text: 'A marketplace for Sri Lankan university students to publish gigs and hire peers, with JWT authentication, an order state flow and payment-gated file unlocking.',
      links: [] },
    { name: 'IBS Pro', type: 'Interview booking system', image: 'ibs.webp', tech: ['Angular', 'Spring Boot', 'MySQL', 'Spring Data JPA'],
      problem: 'Manual interview scheduling caused double-bookings, unclear availability and fragmented workflows.',
      role: 'Built the Angular, Spring Boot and MySQL booking platform, with role-based login routing, a conditional navbar and a Doctris-inspired UI.',
      challenge: 'Fixed post-login redirect loops and missing route mappings, so each role lands on the correct view with consistent navigation.',
      text: 'Connects candidates with technical interviewers: interviewers offer time slots and candidates book them.',
      links: [{ label: 'Frontend', url: 'https://github.com/matheeshapr/ibs-frontend' }, { label: 'Backend', url: 'https://github.com/matheeshapr/ibs_backend' }] }
  ];

  others = [
    { name: 'Burger Shop', tech: 'Angular · Spring Boot · MySQL', text: 'Online food ordering with a live cart.', url: 'https://github.com/matheeshapr/burger-shop-frontend' },
    { name: 'Readgo Library', tech: 'JavaFX · MySQL', text: 'Desktop library management system.', url: 'https://github.com/matheeshapr/Readgo_Management_System' },
    { name: 'Weather Website', tech: 'JavaScript · HTML · CSS', text: 'Location-based weather forecasts.', url: 'https://github.com/matheeshapr/weather' }
  ];
}
