import { Component } from '@angular/core';
import { WhyUsComponent } from "../../Home/why-us/why-us.component";
import { HowWorksComponent } from "../how-works/how-works.component";
import { HistoryComponent } from "../history/history.component";
import { TestimonialComponent } from "../testimonial/testimonial.component";
import { NewsletterComponent } from "../newsletter/newsletter.component";

@Component({
  selector: 'app-about-us',
  imports: [WhyUsComponent, HowWorksComponent, HistoryComponent, TestimonialComponent, NewsletterComponent],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent {

}
