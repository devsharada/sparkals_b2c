import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category',
  imports: [NgFor, RouterLink],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {

  categories = [
    {
      link : '',
      src : 'assets/images/category/ring.png',
      name : 'Ring',
    },
    {
      link : '',
      src : 'assets/images/category/pendant.png',
      name : 'Pendant',
    },
    {
      link : '',
      src : 'assets/images/category/earring.png',
      name : 'Earring',
    },
    {
      link : '',
      src : 'assets/images/category/bracelet.png',
      name : 'Bracelet',
    },
    {
      link : '',
      src : 'assets/images/category/chain.png',
      name : 'Chain',
    },
    {
      link : '',
      src : 'assets/images/category/necklace.png',
      name : 'Necklace',
    },
    {
      link : '',
      src : 'assets/images/category/gemstone.png',
      name : 'Gemstone',
    },
  ]

}
