import { DecimalPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../Core/breadcrumb/breadcrumb.component';
import { RouterLink, Router } from '@angular/router';

interface CartItem {
  id: number;
  name: string;
  sku: string;
  image: string;
  price: number;
  quantity: number;
  link: string;
}

@Component({
  selector: 'app-cart',
  imports: [NgFor, DecimalPipe, BreadcrumbComponent, RouterLink, NgIf],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  cartItems: CartItem[] = [
    {
      id: 1,
      name: 'Modern Muse Natural Emerald Ring',
      sku: '24033',
      image: '/assets/images/product/product5.png',
      price: 207000,
      quantity: 1,
      link: '/product-details',
    },
    {
      id: 2,
      name: 'Modern Muse Natural Emerald Ring',
      sku: '24033',
      image: '/assets/images/product/product5.png',
      price: 207000,
      quantity: 1,
      link: '/product-details',
    },
    {
      id: 3,
      name: 'Modern Muse Natural Emerald Ring',
      sku: '24033',
      image: '/assets/images/product/product5.png',
      price: 207000,
      quantity: 1,
      link: '/product-details',
    },
  ];

  //  quantity control
  increaseQty(item: CartItem) {
    item.quantity++;
  }

  decreaseQty(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity--;
    }
  }
  // for single product price according to qty
  getItemTotal(item: CartItem): number {
    return item.price * item.quantity;
  }

  // all product price
  getCartTotal(): number {
    return this.cartItems.reduce(
      (total, item) => total + this.getItemTotal(item),
      0
    );
  }

  // for shiipping & tax
  shippingCharge = 100; // or dynamic from API
  tax = 0;

  // for total price including shipping & tax
  getFinalTotal(): number {
    return this.getCartTotal() + this.shippingCharge + this.tax;
  }

  // remove product from cart
  removeItem(index: number) {
    this.cartItems.splice(index, 1);
  }

  // for go to checkout
  constructor(private router: Router) {}

  goToCheckout() {
    this.router.navigate(['/checkout']); // make sure /checkout route exists
  }
}
