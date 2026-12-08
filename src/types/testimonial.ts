export type TestimonialRating = 1 | 2 | 3 | 4 | 5;

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  service: string;
  comment: string;
  rating: TestimonialRating;
  isIllustrative: boolean;
  published: boolean;
}
