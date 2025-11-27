import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private storageKey = 'cartItems';
  private cartItemsSubject = new BehaviorSubject<any[]>(this.loadCart());
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {}

  /** ✅ Load cart data from localStorage */
  private loadCart(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  /** ✅ Save cart back to localStorage */
  private saveCart(items: any[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  /** ✅ Get current cart array */
  getCart(): any[] {
    return this.cartItemsSubject.value;
  }

  /** ✅ Add (or increment) product in cart */
  addToCart(product: any): void {
    const items = this.getCart();
    const existing = items.find(p => p.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ ...product, quantity: 1 });
    }

    this.saveCart(items);
    this.cartItemsSubject.next(items);
    console.log('🛒 Added to cart:', items);
  }

  /** ✅ Decrease quantity (remove if zero) */
  decreaseQuantity(productId: number): void {
    const items = this.getCart();
    const existing = items.find(p => p.id === productId);

    if (existing) {
      existing.quantity -= 1;
      if (existing.quantity <= 0) {
        // remove product when quantity becomes 0
        this.removeFromCart(productId);
        return;
      }
    }

    this.saveCart(items);
    this.cartItemsSubject.next(items);
  }

  /** ✅ Remove product completely */
  removeFromCart(productId: number): void {
    const updated = this.getCart().filter(item => item.id !== productId);
    this.saveCart(updated);
    this.cartItemsSubject.next(updated);
    console.log('❌ Removed from cart:', updated);
  }

  /** ✅ Clear entire cart */
  clearCart(): void {
    localStorage.removeItem(this.storageKey);
    this.cartItemsSubject.next([]);
  }

  /** ✅ Calculate total */
  getTotal(): number {
    return this.getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}
