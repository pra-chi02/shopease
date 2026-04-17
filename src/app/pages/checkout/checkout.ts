import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule,FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  cartItems: any[] = [];
  total: number = 0;

  form = {
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    payment: 'cod'
  };

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartItems = this.cartService.getCartItems();
    this.total = this.cartService.getTotalPrice();
  }

  placeOrder() {

    if (!this.form.name || !this.form.phone || !this.form.address) {
      alert('Please fill all required fields');
      return;
    }

    alert('🎉 Order placed successfully!');

    this.cartService.clearCart();
    this.router.navigate(['/']);
  }

}
