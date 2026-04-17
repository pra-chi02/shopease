import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart';
import { ProductService } from '../../services/product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  imports: [FormsModule,CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
   product: any;
  selectedSize: string = '';

  products = [
    {
      id: 1,
      name: "Batman T-Shirt",
      price: 999,
      discount: 30,
      image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg",
      images: [
        "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg",
        "https://images.pexels.com/photos/6311393/pexels-photo-6311393.jpeg"
      ]
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.product = this.products.find(p => p.id == id);
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  addToCart() {
    if (!this.selectedSize) {
      alert("Please select size");
      return;
    }

    this.cartService.addToCart({
      ...this.product,
      size: this.selectedSize
    });
  }
}