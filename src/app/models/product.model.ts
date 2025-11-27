export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  subcategory: string;
  image: string;
  description: string;

  // ✅ New optional fields for product details
  rating?: number;
  highlights?: string[];
  specifications?: { [key: string]: string };
  reviews?: { name: string; rating: number; comment: string }[];
}
