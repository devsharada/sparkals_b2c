import { NgFor } from '@angular/common';
import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-testimonial',
  imports: [NgFor],
  templateUrl: './testimonial.component.html',
  styleUrl: './testimonial.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TestimonialComponent implements AfterViewInit {
  @ViewChild('swiperRef', { static: false }) swiperRef!: ElementRef;
  private initialized = false;

  review = [
    {
      name: 'Deva Prakash',
      image: 'assets/images/home/profile.png',
      rating: 'assets/images/home/rating.png',
      review:
        'My diamond pendant arrived on time and was packaged beautifully. The design is modern yet classy. Very happy with my purchase.',
    },
    {
      name: 'Sujata Suji',
      image: 'assets/images/home/profile.png',
      rating: 'assets/images/home/rating.png',
      review: 'I’m so happy this product is very super.',
    },
    {
      name: 'Deva Prakash',
      image: 'assets/images/home/profile.png',
      rating: 'assets/images/home/rating.png',
      review:
        'My diamond pendant arrived on time and was packaged beautifully. The design is modern yet classy. Very happy with my purchase.',
    },
    {
      name: 'Sujata Suji',
      image: 'assets/images/home/profile.png',
      rating: 'assets/images/home/rating.png',
      review: 'I’m so happy this product is very super.',
    },
    {
      name: 'Deva Prakash',
      image: 'assets/images/home/profile.png',
      rating: 'assets/images/home/rating.png',
      review:
        'My diamond pendant arrived on time and was packaged beautifully. The design is modern yet classy. Very happy with my purchase.',
    },
    {
      name: 'Sujata Suji',
      image: 'assets/images/home/profile.png',
      rating: 'assets/images/home/rating.png',
      review: 'I’m so happy this product is very super.',
    },
  ];

  private initSwiper() {
    if (this.initialized) return;
    const swiperEl = this.swiperRef?.nativeElement as any;
    if (!swiperEl) return;

    Object.assign(swiperEl, {
      slidesPerView: 4,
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
        nextEl: '.swiper-button-reviewnext',
        prevEl: '.swiper-button-reviewprev',
      },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 10 },
        640: { slidesPerView: 2, spaceBetween: 15 },
        768: { slidesPerView: 3, spaceBetween: 15 },
        992: { slidesPerView: 4, spaceBetween: 15 },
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
