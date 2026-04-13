import { Component } from '@angular/core';
import { BreadcrumbComponent } from '../../Core/breadcrumb/breadcrumb.component';
import { NgClass, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NewsletterComponent } from "../../About/newsletter/newsletter.component";

@Component({
  selector: 'app-blog',
  imports: [BreadcrumbComponent, NgFor, RouterLink, NgClass, NewsletterComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {
  braceletBlogs = [
    {
      img: '/assets/images/blogs/blog1.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      bracelet: 'Navagraha Bracelet',
      title: 'Emeralds: The Captivating Green Gems of Ancient Royalty',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog2.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      bracelet: 'Navagraha Bracelet',
      title: 'Sapphires – More Than Blue: Exploring the Rainbow of Corundum',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog3.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      bracelet: 'Navagraha Bracelet',
      title: 'Ruby: The King of Gems and a Symbol of Passion, Love and Power',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog4.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      bracelet: 'Navagraha Bracelet',
      title: 'Emeralds: The Captivating Green Gems of Ancient Royalty',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog5.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      bracelet: 'Navagraha Bracelet',
      title: 'Emeralds: The Captivating Green Gems of Ancient Royalty',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
    {
      img: '/assets/images/blogs/blog6.png',
      alt: 'emerald blog',
      link: '/blogs/blog-details',
      bracelet: 'Navagraha Bracelet',
      title: 'Sapphires – More Than Blue: Exploring the Rainbow of Corundum',
      content:
        'Discover the allure of emeralds, from their geological formation to grading criteria and famous specimens throughout history.',
      date: '12 Jan, 2025',
    },
  ];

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
// Bracelet Pagination
  currentPageBracelet = 1;
  itemsPerPageBracelet = 6;

  get totalPagesBracelet(): number {
    return Math.ceil(this.braceletBlogs.length / this.itemsPerPageBracelet);
  }

  get pagesBracelet(): number[] {
    return Array.from({ length: this.totalPagesBracelet }, (_, i) => i + 1);
  }

  get paginatedBraceletBlogs() {
    const start = (this.currentPageBracelet - 1) * this.itemsPerPageBracelet;
    return this.braceletBlogs.slice(start, start + this.itemsPerPageBracelet);
  }

  changeBraceletPage(page: number) {
    if (page >= 1 && page <= this.totalPagesBracelet) {
      this.currentPageBracelet = page;
    }
  }

  // Gemstone Pagination
  currentPageGemstone = 1;
  itemsPerPageGemstone = 6;

  get totalPagesGemstone(): number {
    return Math.ceil(this.gemstoneBlogs.length / this.itemsPerPageGemstone);
  }

  get pagesGemstone(): number[] {
    return Array.from({ length: this.totalPagesGemstone }, (_, i) => i + 1);
  }

  get paginatedGemstoneBlogs() {
    const start = (this.currentPageGemstone - 1) * this.itemsPerPageGemstone;
    return this.gemstoneBlogs.slice(start, start + this.itemsPerPageGemstone);
  }

  changeGemstonePage(page: number) {
    if (page >= 1 && page <= this.totalPagesGemstone) {
      this.currentPageGemstone = page;
    }
  }
}
