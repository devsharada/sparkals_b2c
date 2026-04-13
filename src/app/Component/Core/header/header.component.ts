import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthComponent } from "../../Unauth/auth/auth.component";

interface NavItem {
  label: string;
  path: string;
}

interface MegaMenuItem {
  label: string;
  image: string;
  path: string;
  description?: string;
}

interface MegaMenuCategory {
  title: string;
  items: MegaMenuItem[];
}

@Component({
  selector: 'app-header',
  imports: [NgIf, NgFor, RouterLink, RouterLinkActive, AuthComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  // login popup functionality

  isAuthOpen = false;
  activeAuthTab: 'login' | 'register' = 'login';

  openAuth(tab: 'login' | 'register' = 'login') {
    this.activeAuthTab = tab;
    this.isAuthOpen = true;
  }

  closeAuth() {
    this.isAuthOpen = false;
  }

  // Mobile menu state
  isMobileMenuOpen = false;
  openTopCategoryIndex: number | null = null; // only one top-level open
  openSubCategoryIndex: number | null = null; // only one sub-category open

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    if (!this.isMobileMenuOpen) {
      this.openTopCategoryIndex = null; // reset on close
    }
  }

  toggleSubCategory(index: number) {
    this.openTopCategoryIndex =
      this.openTopCategoryIndex === index ? null : index;
  }

  isSubCategoryOpen(index: number) {
    return this.openTopCategoryIndex === index;
  }

  closeMenuOnLinkClick() {
    this.isMobileMenuOpen = false;
    this.openTopCategoryIndex = null;
  }

  // Top category
  toggleTopCategory(index: number) {
    this.openTopCategoryIndex =
      this.openTopCategoryIndex === index ? null : index;
    // reset sub-category when changing top category
    this.openSubCategoryIndex = null;
  }
  isTopCategoryOpen(index: number) {
    return this.openTopCategoryIndex === index;
  }

  openSubCategoryIndexes: number[] = [];

  navItems = [
    {
      src: '/assets/images/home/all-stones.png',
      label: 'All Stones',
      path: '',
    },
    {
      src: '/assets/images/home/diamond.png',
      label: 'Diamonds',
      path: '',
    },
    {
      src: '/assets/images/home/gold.png',
      label: 'Gold',
      path: '',
    },
    {
      src: '/assets/images/home/earrings.png',
      label: 'Earrings',
      path: '',
    },
    { src: '/assets/images/home/rings.png', label: 'Rings', path: '' },
    {
      src: '/assets/images/home/pendant.png',
      label: 'Pendant',
      path: '',
    },
    {
      src: '/assets/images/home/bracelet.png',
      label: 'Bracelet',
      path: '',
    },
    {
      src: '/assets/images/home/astrology.png',
      label: 'Astrology',
      path: '',
    },
    {
      src: '/assets/images/home/custom.png',
      label: 'Custom',
      path: '',
    },
    {
      src: '/assets/images/home/gemstone.png',
      label: 'Gemstone Suggestion',
      path: '',
    },
  ];

  activeMenu: string | null = null;
  hoveredMenu: string | null = null;
  activeCategoryIndex: number = 0;
  hoverTimeout: any = null;

  showMenu(label: string) {
    clearTimeout(this.hoverTimeout);
    this.hoveredMenu = label;
  }

  hideMenu() {
    // Delay hiding to prevent flicker
    this.hoverTimeout = setTimeout(() => {
      this.hoveredMenu = null;
    }, 100);
  }

  setActiveCategory(index: number) {
    this.activeCategoryIndex = index;
  }

  isMenuActive(label: string) {
    return this.hoveredMenu === label;
  }

  categories: MegaMenuCategory[] = [
    {
      title: 'Zodiac Stone',
      items: [
        {
          label: 'Yellow Sapphire (Pukhraj)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Red Coral (Moonga)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Blue Sapphire (Neelam)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Cats Eye',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Hessonite (Gomed)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'White Sapphire',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Pearl (Moti)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Emerald (Panna)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Ruby (Manik)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
      ],
    },
    {
      title: 'Popular Vedic Gems',
      items: [
        {
          label: 'Amethyst',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Navratna',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Citrine (Sunela)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Opal',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Fire Opal',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Peridot',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Garnet',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Pitambari Neelam',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Iolite (Neeli)',
          image: '/assets/images/home/stone.png',
          path: '',
        },
        {
          label: 'Turquoise',
          image: '/assets/images/home/stone.png',
          path: '',
        },
      ],
    },

    {
      title: 'Exclusive Gemstone',
      items: [
        {
          label: 'Alexandrite',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Panjshir Emerald',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'Burmese Ruby',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Colombian Emerald',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'kashmir Blue Sapphire',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'No Oil Emerald',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
      ],
    },
    {
      title: 'Other Gemstones',
      items: [
        {
          label: 'Amber',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Moldavite',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'Ametrine',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Moonstone',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'Aquamarine',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Kyanite',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'Lapis Lazuli',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
      ],
    },
    {
      title: 'Special Collection',
      items: [
        {
          label: 'Matched Pairs',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Coral Ganesha',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'Gemstone Sets',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Certified Stones (GRS, GIA, Gubelin, IGI)',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'Parcel Lots',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
        {
          label: 'Fancy Cuts',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/diamond',
        },
        {
          label: 'Carved Gemstones',
          image: '/assets/images/home/stone.png',
          path: '/bracelets/gold',
        },
      ],
    },
  ];
}
