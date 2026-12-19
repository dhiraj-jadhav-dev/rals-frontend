import { Component, inject, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NgIf } from "@angular/common";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ApiService } from "../../core/api.service";
import { getCheckoutKey } from './checkout-attempt';
declare global {
  interface Window {
    Cashfree?: any;
  }
}
@Component({
  selector: "app-checkout",
  standalone: true,
  imports: [FormsModule, NgIf, RouterLink],
  templateUrl: "./checkout.component.html",
})
export class CheckoutComponent implements OnInit {
  api = inject(ApiService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  address: any = {
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  };
  paymentMethod = "COD";
  cashfreeEnabled = false;
  cashfreeMode: 'sandbox' | 'production' = 'sandbox';
  busy = false;
  error = "";
  message = "";
  isResult = false;
  ngOnInit() {
    this.api.paymentMethods().subscribe({ next: methods => {
      this.cashfreeEnabled = methods.cashfreeEnabled;
      this.cashfreeMode = methods.cashfreeMode;
    }, error: () => { this.cashfreeEnabled = false; this.paymentMethod = 'COD'; } });
    const orderId = this.route.snapshot.queryParamMap.get("order_id");
    if (orderId) {
      this.isResult = true;
      this.message = "Checking payment status…";
      this.api
        .verifyCashfree(orderId)
        .subscribe({
          next: (r) =>
            (this.message = r.requiresReview ? 'Payment received. Your order requires review; please contact support.' : r.paid
              ? "Payment successful! Your order is confirmed."
              : "Payment not confirmed yet. Please contact support if money was debited."),
          error: () =>
            (this.message =
              "Could not verify payment. Please contact support."),
        });
    }
  }
  async placeOrder() {
    if (this.busy) return;
    const user = this.api.user$.value;
    if (!user) {
      this.router.navigateByUrl("/login");
      return;
    }
    const items = this.api.cartSnapshot();
    if (!items.length) {
      this.error = "Your bag is empty.";
      return;
    }
    this.busy = true;
    this.error = "";
    const payload = {
      items: items.map((i) => ({ variantId: i.variantId, quantity: i.quantity })),
      shippingAddress: { ...this.address },
      paymentMethod: this.paymentMethod,
    };
    let key: string;
    try {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify({ user: user.id, payload })));
      const fingerprint = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
      key = getCheckoutKey(sessionStorage, fingerprint, () => crypto.randomUUID());
    } catch {
      this.busy = false;
      this.error = 'Unable to safely start checkout. Please try again.';
      return;
    }
    this.api
      .createOrder(payload, key)
      .subscribe({
        next: (order) => {
          if (order.status === 'CANCELLED') {
            sessionStorage.removeItem('rals_checkout_attempt');
            this.busy = false;
            this.error = 'This checkout has expired. Please place a new order.';
            return;
          }
          if (this.paymentMethod === "COD") {
            sessionStorage.removeItem('rals_checkout_attempt');
            this.api.clearCart();
            this.busy = false;
            this.message = `Order ${order.orderNumber} placed. Pay cash on delivery.`;
            return;
          }
          this.api.createCashfreeSession(order.id).subscribe({
            next: (s) => {
              sessionStorage.removeItem('rals_checkout_attempt');
              this.api.clearCart();
              this.busy = false;
              this.launchCashfree(s.paymentSessionId);
            },
            error: (e) => {
              this.busy = false;
              this.error =
                e.error?.message ||
                "Unable to start payment. Contact support before retrying.";
            },
          });
        },
        error: (e) => {
          this.busy = false;
          this.error = e.error?.message || "Unable to place order";
        },
      });
  }
  launchCashfree(sessionId: string) {
    const launch = () => {
      if (!window.Cashfree) { this.error = 'Cashfree checkout SDK is unavailable.'; return; }
      window.Cashfree({ mode: this.cashfreeMode }).checkout({ paymentSessionId: sessionId, redirectTarget: "_self" });
    };
    if (window.Cashfree) { launch(); return; }
    const script = document.createElement('script');
    script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    script.onload = launch;
    script.onerror = () => { script.remove(); this.error = 'Cashfree checkout SDK is unavailable.'; };
    document.head.appendChild(script);
  }
}
