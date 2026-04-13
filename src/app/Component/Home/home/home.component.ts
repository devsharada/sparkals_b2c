import { Component } from '@angular/core';
import { ProductSlider1Component } from "../product-slider1/product-slider1.component";
import { ProductSlider2Component } from "../product-slider2/product-slider2.component";
import { CategoryComponent } from "../category/category.component";
import { RecommendationComponent } from "../recommendation/recommendation.component";
import { WhyUsComponent } from "../why-us/why-us.component";
import { CollectionsComponent } from "../collections/collections.component";
import { HeroSectionComponent } from "../hero-section/hero-section.component";

@Component({
  selector: 'app-home',
  imports: [ProductSlider1Component, ProductSlider2Component, CategoryComponent, RecommendationComponent, WhyUsComponent, CollectionsComponent, HeroSectionComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
