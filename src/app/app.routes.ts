import { Routes } from '@angular/router';
import { StoreComponent } from './features/store/store.component';
import { LoginComponent } from './features/login/login.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { OrdersComponent } from './features/orders/orders.component';
import { AdminComponent } from './features/admin/admin.component';
import { ProfileComponent } from './features/profile/profile.component';
import { FavoritesComponent } from './features/favorites/favorites.component';
import { CartComponent } from './features/cart/cart.component';
import { ProductDetailsComponent } from './features/product-details/product-details.component';
import { InfoPageComponent } from './features/info-page/info-page.component';
export const routes: Routes = [
  { path: '', component: StoreComponent },
  { path: 'product/:slug', component: ProductDetailsComponent },
  { path: 'login', component: LoginComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'orders', component: OrdersComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'payment-result', component: CheckoutComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'wishlist', component: FavoritesComponent },
  { path: 'cart', component: CartComponent },
  { path: 'about-us', component: InfoPageComponent, data: { page: 'about' } },
  { path: 'contact-us', component: InfoPageComponent, data: { page: 'contact' } },
  { path: 'privacy-policy', component: InfoPageComponent, data: { page: 'privacy' } },
  { path: '**', redirectTo: '' }
];
