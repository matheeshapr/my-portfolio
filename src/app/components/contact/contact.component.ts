import { Component } from '@angular/core';
import { SITE } from '../../site';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  site = SITE;
  status = '';

  send(event: Event) {
    event.preventDefault();
    if (!this.site.email) {
      this.status = 'Email is not set up yet. Please reach me on GitHub.';
      return;
    }
    const data = new FormData(event.target as HTMLFormElement);
    const subject = data.get('subject') || 'Portfolio enquiry';
    const body = `${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`;
    this.status = 'Opening your email app. Press send there to finish.';
    window.location.href =
      `mailto:${this.site.email}?subject=${encodeURIComponent(String(subject))}&body=${encodeURIComponent(body)}`;
  }
}
