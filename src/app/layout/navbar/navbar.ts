import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule,FormsModule,CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  isMenuOpen = false;
  searchText: string = '';
  cartCount: number = 0;

  constructor(
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
  }

  openMenu() {
    this.isMenuOpen = true;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }

  // 🔍 SEARCH
  search() {
    if (this.searchText.trim()) {
      this.router.navigate(['/shop'], {
        queryParams: { search: this.searchText }
      });
    }
  }

  // 🛒 CART
  goToCart() {
    this.router.navigate(['/cart']);
  }

  // 🧾 CHECKOUT
  goToCheckout() {
    this.router.navigate(['/checkout']);
  }
}