import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems: any[] = [];

  // 🔁 Reactive streams
  private cartCount = new BehaviorSubject<number>(0);
  private cartItemsSubject = new BehaviorSubject<any[]>([]);

  cartCount$ = this.cartCount.asObservable();
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {
    this.loadCart();
  }

  /* ================= LOAD ================= */
  loadCart() {
    const data = localStorage.getItem('cart');
    this.cartItems = data ? JSON.parse(data) : [];

    this.cartCount.next(this.getTotalQuantity());
    this.cartItemsSubject.next(this.cartItems);
  }

  /* ================= ADD ================= */
  addToCart(product: any) {

    const existing = this.cartItems.find(p => p.id === product.id);

    if (existing) {
      existing.qty += 1;
    } else {
      this.cartItems.push({ ...product, qty: 1 });
    }

    this.saveCart();
  }

  /* ================= REMOVE ================= */
  removeFromCart(index: number) {
    this.cartItems.splice(index, 1);
    this.saveCart();
  }

  /* ================= INCREASE ================= */
  increaseQty(item: any) {
    item.qty += 1;
    this.saveCart();
  }

  /* ================= DECREASE ================= */
  decreaseQty(item: any) {
    if (item.qty > 1) {
      item.qty -= 1;
    } else {
      this.removeFromCart(this.cartItems.indexOf(item));
    }
    this.saveCart();
  }

  /* ================= CLEAR ================= */
  clearCart() {
    this.cartItems = [];
    this.saveCart();
  }

  /* ================= TOTAL PRICE ================= */
  getTotalPrice() {
    return this.cartItems.reduce((total, item) => {
      return total + (item.price * item.qty);
    }, 0);
  }

  /* ================= TOTAL QUANTITY ================= */
  getTotalQuantity() {
    return this.cartItems.reduce((total, item) => {
      return total + item.qty;
    }, 0);
  }

  /* ================= GET ================= */
  getCartItems() {
    return this.cartItems;
  }

  /* ================= SAVE ================= */
  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems));

    this.cartCount.next(this.getTotalQuantity());
    this.cartItemsSubject.next(this.cartItems);
  }
}