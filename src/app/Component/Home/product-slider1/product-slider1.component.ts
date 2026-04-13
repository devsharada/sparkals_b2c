import { NgFor } from '@angular/common';
import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild, } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-slider1',
  imports: [NgFor, RouterLink],
  templateUrl: './product-slider1.component.html',
  styleUrl: './product-slider1.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ProductSlider1Component implements AfterViewInit {
  @ViewChild('swiperRef', { static: false }) swiperRef!: ElementRef;
  private initialized = false;

  products1 = [
    {
      name: 'Brilliant Round White Diamond',
      image1: 'assets/images/product/diamond-ring.png',
      image2: 'assets/images/product/diamond-pendant.png',
      weight: '2.50 ct',
      clarity: 'VVS1 (Round)',
      price: '₹ 2,00,000',
      link: '/product-details',
    },
    {
      name: 'Brilliant Round White Diamond',
      image1: 'assets/images/product/diamond-necklace.png',
      image2: 'assets/images/product/diamond-bracelet.png',
      weight: '2.50 ct',
      clarity: 'VVS1 (Round)',
      price: '₹ 2,00,000',
      link: '/product-details',
    },
    {
      name: 'Brilliant Round White Diamond',
      image1: 'assets/images/product/diamond-ring1.png',
      image2: 'assets/images/product/diamond-ring.png',
      weight: '2.50 ct',
      clarity: 'VVS1 (Round)',
      price: '₹ 2,00,000',
      link: '/product-details',
    },
    {
      name: 'Brilliant Round White Diamond',
      image1: 'assets/images/product/diamond-bracelet.png',
      image2: 'assets/images/product/diamond-necklace.png',
      clarity: 'VVS1 (Round)',
      price: '₹ 2,00,000',
      link: '/product-details',
    },
    {
      name: 'Brilliant Round White Diamond',
      image1: 'assets/images/product/diamond-pendant.png',
      image2: 'assets/images/product/diamond-ring1.png',
      weight: '2.50 ct',
      clarity: 'VVS1 (Round)',
      price: '₹ 2,00,000',
      link: '/product-details',
    },
    {
      name: 'Brilliant Round White Diamond',
      image1: 'assets/images/product/diamond-ring1.png',
      image2: 'assets/images/product/diamond-ring.png',
      weight: '2.50 ct',
      clarity: 'VVS1 (Round)',
      price: '₹ 2,00,000',
      link: '/product-details',
    },
  ];

  private initSwiper() {
    if (this.initialized) return;
    const swiperEl = this.swiperRef?.nativeElement as any;
    if (!swiperEl) return;

    Object.assign(swiperEl, {
      slidesPerView: 6,
      spaceBetween: 20,
      loop: true,
      speed: 500,
      grabCursor: true,
      freeMode: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false, // autoplay resumes after interaction
      },
      navigation: {
        nextEl: '.swiper-button-next2',
        prevEl: '.swiper-button-prev2',
      },
      breakpoints: {
        320: { slidesPerView: 2, spaceBetween: 10 },
        640: { slidesPerView: 3, spaceBetween: 15 },
        992: { slidesPerView: 4, spaceBetween: 15 },
        1200: { slidesPerView: 5, spaceBetween: 20 },
      },
    });

    setTimeout(() => {
      swiperEl.initialize?.();
      this.initialized = true;

      // Pause autoplay on hover
      swiperEl.addEventListener('mouseenter', () =>
        swiperEl.swiper.autoplay?.stop()
      );
      swiperEl.addEventListener('mouseleave', () =>
        swiperEl.swiper.autoplay?.start()
      );
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initSwiper();
    }, 0);
  }
}

