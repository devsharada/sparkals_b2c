import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgFor, NgIf } from '@angular/common';

interface Option {
  name: string;
  selected: boolean;
}

interface Filter {
  name: string;
  options?: Option[]; // Optional, for simple filters
  subOptions?: {
    // For grouped options like Finish
    group: string;
    options: Option[];
  }[];
}

@Component({
  selector: 'app-filter',
  imports: [NgIf, NgFor, FormsModule, DecimalPipe],
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css'],
  standalone: true,
})
export class FilterComponent {
  showMore = false;
  openDropdown: string | null = null;
  g: any;
  Math: any;

  toggleDropdown(name: string) {
    this.openDropdown = this.openDropdown === name ? null : name;
  }

  isDropdownOpen(name: string): boolean {
    return this.openDropdown === name;
  }

  toggleFilters() {
    this.showMore = !this.showMore;
    this.openDropdown = null;
  }

  toggleOption(option: Option) {
    option.selected = !option.selected;
  }

  // Select all simple options
  selectAll(options: Option[]) {
    options.forEach((option) => (option.selected = true));
  }

  // Clear all simple options
  clearAll(options: Option[]) {
    options.forEach((option) => (option.selected = false));
  }

  // Select all grouped options
  selectAllSubOptions(filter: Filter) {
    if (filter.subOptions) {
      filter.subOptions.forEach((group) => this.selectAll(group.options));
    }
  }

  // Clear all grouped options
  clearAllSubOptions(filter: Filter) {
    if (filter.subOptions) {
      filter.subOptions.forEach((group) => this.clearAll(group.options));
    }
  }

  selectedOptionsSummary(filter: Filter): string {
    if (filter.options) {
      const selected = filter.options
        .filter((o) => o.selected)
        .map((o) => o.name);
      return selected.length ? selected.join(', ') : filter.name;
    } else if (filter.subOptions) {
      // For grouped options, show "Cut: ..., Polish: ..."
      return filter.subOptions
        .map((group) => {
          const selected = group.options
            .filter((o) => o.selected)
            .map((o) => o.name);
          return `${group.group}: ${
            selected.length ? selected.join(', ') : ''
          }`;
        })
        .join(' | ');
    }
    return filter.name;
  }

  // === Filter Options ===
  shapes: Option[] = [
    { name: 'Princess', selected: false },
    { name: 'Round', selected: false },
    { name: 'Emerald', selected: false },
    { name: 'Oval', selected: false },
  ];

  colors: Option[] = [
    { name: 'A', selected: false },
    { name: 'B', selected: false },
    { name: 'C', selected: false },
    { name: 'D', selected: false },
  ];

  clarities: Option[] = [
    { name: 'FL', selected: false },
    { name: 'IF', selected: false },
    { name: 'VVS1', selected: false },
    { name: 'VVS2', selected: false },
    { name: 'VS1', selected: false },
    { name: 'VS2', selected: false },
  ];

  labs: Option[] = [
    { name: 'GAI', selected: false },
    { name: 'IGI', selected: false },
    { name: 'HRD', selected: false },
    { name: 'AGS', selected: false },
  ];

  shortcuts: Option[] = [
    { name: '3EX', selected: false },
    { name: '3EXNON', selected: false },
    { name: '3VG+', selected: false },
    { name: '100%EYCLEAN', selected: false },
  ];

  finishCut: Option[] = [
    { name: 'ID', selected: false },
    { name: 'VG', selected: false },
    { name: 'FR', selected: false },
    { name: 'EX', selected: false },
    { name: 'GD', selected: false },
    { name: 'PR', selected: false },
  ];

  finishPolish: Option[] = [
    { name: 'ID', selected: false },
    { name: 'VG', selected: false },
    { name: 'FR', selected: false },
    { name: 'EX', selected: false },
    { name: 'GD', selected: false },
    { name: 'PR', selected: false },
  ];

  intensities: Option[] = [
    { name: 'Faint', selected: false },
    { name: 'Very Light', selected: false },
    { name: 'Fancy', selected: false },
    { name: 'Fancy Intense', selected: false },
    { name: 'Fancy Vivid', selected: false },
  ];

  locations: Option[] = [{ name: 'India', selected: false }];

  brands: Option[] = [
    { name: 'Canada Mark', selected: false },
    { name: 'Argle', selected: false },
    { name: 'Forever Mark', selected: false },
    { name: 'Other', selected: false },
  ];

  fluorescences: Option[] = [
    { name: 'None', selected: false },
    { name: 'Faint', selected: false },
    { name: 'Medium', selected: false },
    { name: 'Strong', selected: false },
    { name: 'Very Strong', selected: false },
  ];

  keyToSymbols: Option[] = [
    { name: 'Bearding', selected: false },
    { name: 'Brown Patch of Color', selected: false },
    { name: 'Needle', selected: false },
    { name: 'No Inclusion', selected: false },
    { name: 'Pinpoint', selected: false },
    { name: 'Reflecting Surface Graining', selected: false },
    { name: 'Surface Graining', selected: false },
    { name: 'Twinning Wisp', selected: false },
    { name: 'Crystal', selected: false },
    { name: 'Bruise', selected: false },
    { name: 'Cavity', selected: false },
    { name: 'Chip', selected: false },
    { name: 'Cleavage', selected: false },
    { name: 'Cloud', selected: false },
    { name: 'Internal Graining', selected: false },
    { name: 'Crystal Surface', selected: false },
    { name: 'Etch Channel', selected: false },
    { name: 'Extra Facet', selected: false },
    { name: 'Feather', selected: false },
    { name: 'Flux Remnant', selected: false },
    { name: 'Indented Natural', selected: false },
    { name: 'Natural', selected: false },
    { name: 'Internal Inscription', selected: false },
    { name: 'Internal Laser Drilling', selected: false },
    { name: 'Knot', selected: false },
    { name: 'Laser Drill Hole', selected: false },
    { name: 'Manufacturing Remnant', selected: false },
    { name: 'Minor Details of Polish', selected: false },
  ];

  origins: Option[] = [
    { name: 'Australia', selected: false },
    { name: 'Angola', selected: false },
    { name: 'Botswana', selected: false },
    { name: 'Brazil', selected: false },
    { name: 'Canada', selected: false },
    { name: 'Congo', selected: false },
    { name: 'DTC', selected: false },
    { name: 'Lesotho', selected: false },
    { name: 'Liberia', selected: false },
    { name: 'Namibia', selected: false },
    { name: 'Russia', selected: false },
    { name: 'Sierra Leone', selected: false },
    { name: 'South Africa', selected: false },
    { name: 'Tanzania', selected: false },
    { name: 'Zimbabwe', selected: false },
    { name: 'Other', selected: false },
  ];

  // === Filters Array ===
  filtersMain: Filter[] = [
    { name: 'Price' },
    { name: 'Shapes', options: this.shapes },
    { name: 'Color', options: this.colors },
    { name: 'Carat' },
    { name: 'Clarity', options: this.clarities },
    { name: 'Lab', options: this.labs },
  ];

  filtersMore: Filter[] = [
    { name: 'Shortcut', options: this.shortcuts },
    {
      name: 'Finish', // Merged Cut & Polish
      subOptions: [
        { group: 'Cut', options: this.finishCut },
        { group: 'Polish', options: this.finishPolish },
      ],
    },
    { name: 'Intensity', options: this.intensities },
    { name: 'Location', options: this.locations },
    { name: 'Brand', options: this.brands },
    { name: 'Fluorescence', options: this.fluorescences },
    { name: 'Key To Symbol', options: this.keyToSymbols },
    { name: 'Origin', options: this.origins },
  ];

// price range slider

  @ViewChild('slider') slider!: ElementRef;

  priceRange = { min: 0, max: 10000, selectedMin: 1000, selectedMax: 5000 };
  dragging: 'min' | 'max' | null = null;

  get minPercent() {
    return ((this.priceRange.selectedMin - this.priceRange.min) / (this.priceRange.max - this.priceRange.min)) * 100;
  }

  get maxPercent() {
    return ((this.priceRange.selectedMax - this.priceRange.min) / (this.priceRange.max - this.priceRange.min)) * 100;
  }

  startDrag(event: MouseEvent | TouchEvent, handle: 'min' | 'max') {
    event.preventDefault();
    this.dragging = handle;
    window.addEventListener('mousemove', this.onDrag);
    window.addEventListener('mouseup', this.stopDrag);
    window.addEventListener('touchmove', this.onDrag);
    window.addEventListener('touchend', this.stopDrag);
  }

  onDrag = (event: MouseEvent | TouchEvent) => {
    if (!this.dragging) return;
    const sliderRect = this.slider.nativeElement.getBoundingClientRect();
    let clientX = (event as MouseEvent).clientX;
    if ((event as TouchEvent).touches) clientX = (event as TouchEvent).touches[0].clientX;
    let percent = ((clientX - sliderRect.left) / sliderRect.width) * 100;
    percent = Math.max(0, Math.min(100, percent));

    const value = Math.round(this.priceRange.min + (percent / 100) * (this.priceRange.max - this.priceRange.min));

    if (this.dragging === 'min') {
      this.priceRange.selectedMin = Math.min(value, this.priceRange.selectedMax);
    } else if (this.dragging === 'max') {
      this.priceRange.selectedMax = Math.max(value, this.priceRange.selectedMin);
    }
  };

  stopDrag = () => {
    this.dragging = null;
    window.removeEventListener('mousemove', this.onDrag);
    window.removeEventListener('mouseup', this.stopDrag);
    window.removeEventListener('touchmove', this.onDrag);
    window.removeEventListener('touchend', this.stopDrag);
  };

// Carat range slider
  caratRange = { min: 0, max: 96, selectedMin: 10, selectedMax: 50 };
draggingCarat: 'min' | 'max' | null = null;

get caratMinPercent() {
  return ((this.caratRange.selectedMin - this.caratRange.min) / (this.caratRange.max - this.caratRange.min)) * 100;
}

get caratMaxPercent() {
  return ((this.caratRange.selectedMax - this.caratRange.min) / (this.caratRange.max - this.caratRange.min)) * 100;
}

startCaratDrag(event: MouseEvent | TouchEvent, handle: 'min' | 'max') {
  event.preventDefault();
  this.draggingCarat = handle;
  window.addEventListener('mousemove', this.onCaratDrag);
  window.addEventListener('mouseup', this.stopCaratDrag);
  window.addEventListener('touchmove', this.onCaratDrag);
  window.addEventListener('touchend', this.stopCaratDrag);
}

onCaratDrag = (event: MouseEvent | TouchEvent) => {
  if (!this.draggingCarat) return;
  const sliderRect = this.caratSlider.nativeElement.getBoundingClientRect();
  let clientX = (event as MouseEvent).clientX;
  if ((event as TouchEvent).touches) clientX = (event as TouchEvent).touches[0].clientX;
  let percent = ((clientX - sliderRect.left) / sliderRect.width) * 100;
  percent = Math.max(0, Math.min(100, percent));
  const value = Math.round(this.caratRange.min + (percent / 100) * (this.caratRange.max - this.caratRange.min));

  if (this.draggingCarat === 'min') {
    this.caratRange.selectedMin = Math.min(value, this.caratRange.selectedMax);
  } else if (this.draggingCarat === 'max') {
    this.caratRange.selectedMax = Math.max(value, this.caratRange.selectedMin);
  }
};

stopCaratDrag = () => {
  this.draggingCarat = null;
  window.removeEventListener('mousemove', this.onCaratDrag);
  window.removeEventListener('mouseup', this.stopCaratDrag);
  window.removeEventListener('touchmove', this.onCaratDrag);
  window.removeEventListener('touchend', this.stopCaratDrag);
};

@ViewChild('caratSlider') caratSlider!: ElementRef;

}
