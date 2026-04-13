import { Routes } from '@angular/router';
import { HomeComponent } from './Component/Home/home/home.component';
import { AboutUsComponent } from './Component/About/about-us/about-us.component';
import { HeroSectionComponent } from './Component/Products/hero-section/hero-section.component';
import { ProductComponent } from './Component/Product-details/product/product.component';
import { CartComponent } from './Component/Cart/cart/cart.component';
import { WishlistComponent } from './Component/Wishlist/wishlist/wishlist.component';
import { CheckoutLayoutComponent } from './Component/Checkout/checkout-layout/checkout-layout.component';
import { PrivacyPolicyComponent } from './Component/Core/privacy-policy/privacy-policy.component';
import { TermsAndConditionsComponent } from './Component/Core/terms-and-conditions/terms-and-conditions.component';
import { ReturnAndRefundPolicyComponent } from './Component/Core/return-and-refund-policy/return-and-refund-policy.component';
import { FaqComponent } from './Component/Core/faq/faq.component';
import { ContactComponent } from './Component/Contact-us/contact/contact.component';
import { AccountComponent } from './Component/User/account/account.component';
import { ProfileComponent } from './Component/User/profile/profile.component';
import { AddressComponent } from './Component/User/address/address.component';
import { OrdersComponent } from './Component/User/orders/orders.component';
import { UserCartComponent } from './Component/User/user-cart/user-cart.component';
import { UserWishlistComponent } from './Component/User/user-wishlist/user-wishlist.component';
import { BlogComponent } from './Component/Blogs/blog/blog.component';
import { BlogDetailsComponent } from './Component/Blogs/blog-details/blog-details.component';

export const routes: Routes = [
   { path: '', component: HomeComponent},
   { path: 'home', component: HomeComponent},
   { path: 'about-us', component: AboutUsComponent},
   { path: 'products', component: HeroSectionComponent},
   { path: 'product-details', component: ProductComponent},
   { path: 'cart', component: CartComponent},
   { path: 'wishlist', component: WishlistComponent},
   { path: 'checkout', component: CheckoutLayoutComponent},
   { path: 'privacy-policy', component: PrivacyPolicyComponent},
   { path: 'terms-and-conditions', component: TermsAndConditionsComponent},
   { path: 'return-and-refund-policy', component: ReturnAndRefundPolicyComponent},
   { path: 'faq', component: FaqComponent},
   { path: 'contact-us', component: ContactComponent},
   { path: 'blogs', component: BlogComponent},
   { path: 'blogs/blog-details', component: BlogDetailsComponent},

   {
       path: 'user', component: AccountComponent, data: { hideLayout: false },
       children: [
         { path: 'profile', component: ProfileComponent },
         { path: 'address', component: AddressComponent },
         { path: 'orders', component: OrdersComponent },
         { path: 'cart', component: UserCartComponent },
         { path: 'wishlist', component: UserWishlistComponent },
         { path: '', redirectTo: 'profile', pathMatch: 'full' }
       ]
     }
];
