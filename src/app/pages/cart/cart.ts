import { Component } from '@angular/core';
import { CartService } from '../../services/cart';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [FormsModule,CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
   
  cartItems: any[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotalPrice();
    });
  }

  increase(item: any) {
    this.cartService.increaseQty(item);
  }

  decrease(item: any) {
    this.cartService.decreaseQty(item);
  }

  remove(i: number) {
    this.cartService.removeFromCart(i);
  }

  clear() {
    this.cartService.clearCart();
  }
}
