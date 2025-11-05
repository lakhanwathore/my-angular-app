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

  /** ✅ Load cart data from localStorage (works for guests & logged-in users) */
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

  /** ✅ Add a product (guest or logged-in) */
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
    console.log('🛒 Cart updated:', items);
  }

  /** ✅ Remove product from cart by ID */
  removeFromCart(productId: number): void {
    const updated = this.getCart().filter(item => item.id !== productId);
    this.saveCart(updated);
    this.cartItemsSubject.next(updated);
  }

  /** ✅ Clear all cart items (used after order or logout) */
  clearCart(): void {
    localStorage.removeItem(this.storageKey);
    this.cartItemsSubject.next([]);
  }

  /** ✅ Get total amount for checkout */
  getTotal(): number {
    return this.getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
  }
}
