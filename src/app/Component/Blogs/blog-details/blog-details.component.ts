import { Component } from '@angular/core';
import { BreadcrumbComponent } from "../../Core/breadcrumb/breadcrumb.component";
import { RelatedBlogsComponent } from "../related-blogs/related-blogs.component";

@Component({
  selector: 'app-blog-details',
  imports: [BreadcrumbComponent, RelatedBlogsComponent],
  templateUrl: './blog-details.component.html',
  styleUrl: './blog-details.component.css'
})
export class BlogDetailsComponent {

}
