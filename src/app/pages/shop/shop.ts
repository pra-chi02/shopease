import { Component } from '@angular/core';
import { ProductService } from '../../services/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [ProductCard, CommonModule, FormsModule],
  templateUrl: './shop.html',
  styleUrls: ['./shop.css'], // ✅ FIXED
})
export class Shop {
   
 
  products = [
    { id: 1, name: "Batman T-Shirt", price: 699, image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg" },
    { id: 2, name: "Casual Shirt", price: 999, image: "https://images.pexels.com/photos/6311393/pexels-photo-6311393.jpeg" },
    { id: 3, name: "Winter Hoodie", price: 1499, image: "https://images.pexels.com/photos/6311394/pexels-photo-6311394.jpeg" },
    { id: 4, name: "Blue Jeans", price: 1299, image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" }
  ];
  searchText: any;

  get filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }


}