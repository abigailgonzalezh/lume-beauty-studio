export type ServiceCategory =
  | "nails"
  | "lashes"
  | "brows"
  | "facials";

export type ServiceFilter = "all" | ServiceCategory;

export interface ServiceImage {
  src: string;
  alt: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  price: number;
  duration: number;
  image: ServiceImage;
  featured: boolean;
  available: boolean;
}

export interface ServiceCategoryInfo {
  id: ServiceCategory;
  label: string;
  description: string;
}
