import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatedBlogsComponent } from './related-blogs.component';
import { provideRouter } from '@angular/router';

describe('RelatedBlogsComponent', () => {
  let component: RelatedBlogsComponent;
  let fixture: ComponentFixture<RelatedBlogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RelatedBlogsComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RelatedBlogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
