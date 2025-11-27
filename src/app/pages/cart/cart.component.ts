import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from 'src/app/services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OrderService } from 'src/app/services/order.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  items: any[] = [];
  total = 0;

  constructor(
    private cartService: CartService,
    private snack: MatSnackBar,
    private router: Router,
    private orderService: OrderService
  ) { }

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.items = items;
      this.total = this.cartService.getTotal();
    });
  }

  addToCart(item: any): void {
    this.cartService.addToCart(item);
    this.snack.open('Added one more item', 'Close', { duration: 1000 });
  }

  decreaseItem(item: any): void {
    this.cartService.decreaseQuantity(item.id);
    this.snack.open('Item quantity updated', 'Close', { duration: 1000 });
  }

  removeItem(id: number): void {
    this.cartService.removeFromCart(id);
    this.snack.open('Item removed from cart', 'Close', { duration: 1500 });
  }

  clearCart(): void {
    if (this.items.length === 0) {
      this.snack.open('Your cart is already empty', 'Close', { duration: 1500 });
      return;
    }
    this.cartService.clearCart();
    this.snack.open('🧹 Cart cleared successfully', 'Close', { duration: 1500 });
  }

  checkout(): void {
    const token = localStorage.getItem('token');
    const isLoggedIn = !!token;

    if (this.items.length === 0) {
      this.snack.open('🛒 Your cart is empty!', 'Close', { duration: 2000 });
      return;
    }

    if (!isLoggedIn) {
      this.snack.open('Please log in to place your order.', 'Close', { duration: 2500 });
      this.router.navigate(['/auth/login']);
      return;
    }

    // ✅ Save the current cart as an order
    const order = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: [...this.items],
      total: this.total
    };

    this.orderService.addOrder(order);


    this.snack.open('🛍️ Checkout successful! Thank you for your purchase.', 'Close', {
      duration: 2500,
    });

    this.cartService.clearCart();
    
    setTimeout(() => this.router.navigate(['/orders']), 2500);
  }
}
