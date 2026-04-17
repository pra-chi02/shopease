import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-men',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './men.html',
  styleUrl: './men.css',
})
export class Men {
    category: string = '';
  searchText: string = '';
  maxPrice: number = 2000;
  sortOption: string = '';

  allProducts: any[] = [];
  filteredProducts: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService
  ) {}

  // ================= INIT =================
  ngOnInit() {
    this.loadProducts();

    this.route.params.subscribe(params => {
      this.category = params['category'];
      this.filterProducts();
    });
  }

  // ================= DATA =================
  loadProducts() {
    this.allProducts = [
      { id: 1, name: "Batman T-Shirt", category: "tshirts", price: 699, image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg" },
      { id: 2, name: "Casual Shirt", category: "shirts", price: 999, image: "https://images.pexels.com/photos/6311393/pexels-photo-6311393.jpeg" },
      { id: 3, name: "Winter Hoodie", category: "hoodies", price: 1499, image: "https://images.pexels.com/photos/6311394/pexels-photo-6311394.jpeg" },
      { id: 4, name: "Blue Jeans", category: "jeans", price: 1299, image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg" },
      { id: 5, name: "Joggers", category: "joggers", price: 899, image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
      { id: 6, name: "Sneakers", category: "sneakers", price: 1999, image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg" }
    ];

    this.filterProducts();
  }

  // ================= CATEGORY FILTER =================
  filterProducts() {
    if (!this.category) {
      this.filteredProducts = this.allProducts;
    } else {
      this.filteredProducts = this.allProducts.filter(
        p => p.category === this.category
      );
    }
  }

  // ================= FINAL FILTER PIPE =================
  get finalProducts() {

    let data = [...this.filteredProducts];

    // 🔍 SEARCH
    if (this.searchText) {
      data = data.filter(p =>
        p.name.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    // 💰 PRICE FILTER
    data = data.filter(p => p.price <= this.maxPrice);

    // 🔄 SORTING
    if (this.sortOption === 'low') {
      data.sort((a, b) => a.price - b.price);
    } 
    else if (this.sortOption === 'high') {
      data.sort((a, b) => b.price - a.price);
    }

    return data;
  }

  // ================= CART =================
  add(product: any) {
    this.cartService.addToCart(product);
  }

}