import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from 'src/app/services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';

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
    private router: Router
  ) {}

  ngOnInit(): void {
    // ✅ Subscribe to cart updates
    this.cartService.cartItems$.subscribe(items => {
      this.items = items;
      this.total = this.cartService.getTotal();
      console.log('🧾 Cart updated:', this.items);
    });
  }

  // 🗑️ Remove a single item from the cart
  removeItem(id: number): void {
    this.cartService.removeFromCart(id);
    this.snack.open('Item removed from cart', 'Close', { duration: 1500 });
  }

  // 🚮 Clear all items
  clearCart(): void {
    if (this.items.length === 0) {
      this.snack.open('Your cart is already empty', 'Close', { duration: 1500 });
      return;
    }

    this.cartService.clearCart();
    this.snack.open('🧹 Cart cleared successfully', 'Close', { duration: 1500 });
  }

  // 💳 Proceed to Checkout
  checkout(): void {
    const token = localStorage.getItem('token');
    const isLoggedIn = !!token; // ✅ Check if user is logged in

    if (this.items.length === 0) {
      this.snack.open('🛒 Your cart is empty!', 'Close', { duration: 2000 });
      return;
    }

    // 🔒 Require login before placing order
    if (!isLoggedIn) {
      this.snack.open('Please log in to place your order.', 'Close', { duration: 2500 });
      this.router.navigate(['/auth/login']);
      return;
    }

    // ✅ Proceed with checkout if logged in
    this.snack.open('🛍️ Checkout successful! Thank you for your purchase.', 'Close', {
      duration: 2500,
    });

    // ✅ Clear cart after successful checkout
    this.cartService.clearCart();

    // ✅ Optional redirect to Orders or Thank You page
    setTimeout(() => {
      this.router.navigate(['/orders']);
    }, 2500);
  }
}
