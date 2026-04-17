import { Component, input, Input } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'], // ✅ FIXED
})
export class ProductCard {
    @Input() product: any;

  constructor(private router: Router) {}

  viewProduct() {
    this.router.navigate(['/product', this.product.id]);
  }
}