import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-info-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="info-page">
      @switch (page) {
        @case ('about') {
          <h1>About Us</h1>
          <p>Welcome to RALS, where everyday style is an opportunity to express who you are.</p>
          <h2>Made for your everyday</h2>
          <p>We believe getting dressed should feel easy and personal. Explore styles that fit your day, your mood, and your own way of standing out.</p>
          <h2>Dress different. Feel RALS.</h2>
          <p>From discovering a new favorite to putting together your next look, we're here for the moments that make your style yours.</p>
          <p><a routerLink="/">Explore the collection</a></p>
        }
        @case ('contact') {
          <h1>Contact Us</h1>
          <p>Have a question about your order, your account, or shopping with RALS? We're here to help.</p>
          <h2>Orders and delivery</h2>
          <p>Visit <a routerLink="/orders">My Orders</a> to see your orders and their latest available status. For an order question, have your order number ready when contacting us.</p>
          <h2>Your account</h2>
          <p>Visit <a routerLink="/profile">My Account</a> to view or update your profile and saved addresses.</p>
          <h2>Get in touch</h2>
          <p>Our contact details will be added here soon. Please don't share passwords or payment information when asking for help.</p>
        }
        @case ('privacy') {
          <h1>Privacy Policy</h1>
          <p>We respect your privacy. This overview explains the information used by the RALS storefront. A complete privacy policy is being prepared.</p>
          <h2>Information you provide</h2>
          <p>When you create an account or place an order, you may provide your name, email address, phone number and delivery address. You can also save and update addresses in your account.</p>
          <h2>How information is used</h2>
          <p>These details are used to provide your account, process your order and arrange delivery. If you choose online payment, you are directed to Cashfree to complete the payment.</p>
          <h2>Information stored on your device</h2>
          <p>The storefront uses browser storage for features such as your sign-in session, favorites, cart and checkout. You can manage stored site data through your browser settings; clearing it may sign you out or remove locally saved items.</p>
          <h2>Your account details</h2>
          <p>You can review and update your profile and saved addresses in <a routerLink="/profile">My Account</a>. Contact details for privacy questions will be added to our <a routerLink="/contact-us">Contact Us</a> page.</p>
        }
      }
    </article>
  `
})
export class InfoPageComponent {
  readonly page = inject(ActivatedRoute).snapshot.data['page'];
}
