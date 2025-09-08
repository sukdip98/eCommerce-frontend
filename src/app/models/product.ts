import { Category } from "../enums/category.enum";

export interface Product {
    id: string;
    name: string;
    description: string;
    originalPrice: number;
    discountedPrice: number;
    category: Category;
    imageUrls: string[];
}