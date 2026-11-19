import { Component } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  inStock: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  products: Product[] = [
    {
      id: 1,
      name: 'Produit 1',
      description: 'Courte description du produit.',
      price: 49,
      imageUrl: 'https://placehold.co/400x200',
      inStock: true
    },
    {
      id: 2,
      name: 'Produit 2',
      description: 'Autre description du produit.',
      price: 89,
      imageUrl: 'https://placehold.co/400x200',
      inStock: false
    }
  ];

  addToCart(product: Product): void {
    console.log('Ajouté au panier :', product);
  }
}
