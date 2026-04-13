import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DecimalPipe, NgFor, NgStyle } from '@angular/common';
import { RouterLink } from '@angular/router';

interface orderItems {
  id: number;
  name: string;
  sku: string;
  image: string;
  price: number;
  quantity: number;
  link: string;
}

@Component({
  selector: 'app-order-placed',
  imports: [NgFor, DecimalPipe, NgStyle, RouterLink],
  templateUrl: './order-placed.component.html',
  styleUrl: './order-placed.component.css',
})
export class OrderPlacedComponent implements OnInit {
  @Output() continue = new EventEmitter<void>();
  @Input() height = 40; // height in px
  @Input() peaks = 20; // number of peaks
  @Input() peakHeightPercent = 50; // height of peaks as percentage of div height

  clipPath = '';

  ngOnInit(): void {
    this.generateClipPath();
  }

  generateClipPath() {
    let points = '0% 0%,';
    for (let i = 1; i <= this.peaks * 2; i++) {
      const x = (i / (this.peaks * 2)) * 100;
      const y = i % 2 === 0 ? 0 : this.peakHeightPercent;
      points += `${x}% ${y}%,`;
    }
    points += '100% 100%, 0% 100%'; // bottom-right & bottom-left
    this.clipPath = `polygon(${points})`;
  }

  orderItems = [
    {
      id: 1,
      name: 'Modern Muse Natural Emerald Ring - 5.2 Ct',
      sku: '24033',
      image: '/assets/images/product/product5.png',
      price: 207000,
      quantity: 1,
      link: '/product-details',
    },
    {
      id: 1,
      name: 'Modern Muse Natural Emerald Ring - 5.2 Ct',
      sku: '24033',
      image: '/assets/images/product/product5.png',
      price: 100000,
      quantity: 2,
      link: '/product-details',
    },
  ];

  // for single product price according to qty
  getItemTotal(item: orderItems): number {
    return item.price * item.quantity;
  }

  // all product price
  getCartTotal(): number {
    return this.orderItems.reduce(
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
}
