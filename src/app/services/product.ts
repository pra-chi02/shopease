import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products = [
    {
      id: 1,
      name: 'Slim Fit Jeans',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246'
    },
    {
      id: 2,
      name: 'Cargo Pants',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1516822003754-cca485356ecb'
    },
    {
      id: 3,
      name: 'Denim Jacket',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1520975922284-7b7dbe1a8eaa'
    }
  ];

  getProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(p => p.id === id);
  }
}