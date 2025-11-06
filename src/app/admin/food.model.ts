// src/app/admin/food.model.ts
export interface Food {
  id: number;
  name: string;
  description?: string;
  category?: string;
  price: number;
  available: boolean;
  image_url?: string; // lowercase with underscore
}








