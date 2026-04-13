import { NgFor } from '@angular/common';
import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild, } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-related-blogs',
  imports: [NgFor, RouterLink],
  templateUrl: './related-blogs.component.html',
  styleUrl: './related-blogs.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class RelatedBlogsComponent implements AfterViewInit {
  @ViewChild('swiperRef', { static: false }) swiperRef!: ElementRef;
  private initialized = false;

    gemstoneBlogs = [
    {
      img: '/assets/images/blogs/blog7.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      stone: 'Emerald',
      title: 'Emeralds: The Captivating Green Gems of Ancient Royalty',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog8.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      stone: 'Sapphire',
      title: 'Sapphires – More Than Blue: Exploring the Rainbow of Corundum',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog9.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      stone: 'Ruby',
      title: 'Ruby: The King of Gems and a Symbol of Passion, Love and Power',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog10.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      stone: 'Emerald',
      title: 'Emeralds: The Captivating Green Gems of Ancient Royalty',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog11.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      stone: 'Emerald',
      title: 'Emeralds: The Captivating Green Gems of Ancient Royalty',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog12.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      stone: 'Sapphire',
      title: 'Sapphires – More Than Blue: Exploring the Rainbow of Corundum',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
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
        nextEl: '.blog-button-next',
        prevEl: '.blog-button-prev',
      },
      breakpoints: {
        320: { slidesPerView: 1, spaceBetween: 10 },
        640: { slidesPerView: 2, spaceBetween: 15 },
        992: { slidesPerView: 3, spaceBetween: 15 },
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
