import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  userName = 'Lakhan';
  isLoggedIn = false;
  selectedCategory: string = '';
  filteredProducts: any[] = [];

  // 🛍️ Product List with Categories
  products = [
    { id: 1, name: 'Wireless Headphones', price: 1999, category: 'Electronics', image: 'assets/images/headphones.jpg', description: 'Crystal clear sound' },
    { id: 2, name: 'Smart Watch', price: 2999, category: 'Electronics', image: 'assets/images/smartwatch.jpg', description: 'Track your fitness goals' },
    { id: 3, name: 'Bluetooth Speaker', price: 1499, category: 'Electronics', image: 'assets/images/speaker.jpg', description: 'Powerful bass and clear sound' },
    { id: 4, name: 'Gaming Mouse', price: 999, category: 'Electronics', image: 'assets/images/mouse.jpg', description: 'Ergonomic and responsive' },
    { id: 5, name: 'Cricket Bat', price: 2499, category: 'Sports', image: 'assets/images/bat.jpg', description: 'Professional grade bat' },
    { id: 6, name: 'Football', price: 899, category: 'Sports', image: 'assets/images/football.jpg', description: 'Durable and high-quality' },
    { id: 7, name: 'Sofa Set', price: 15999, category: 'Furniture', image: 'assets/images/sofa.jpg', description: 'Modern and comfortable sofa' },
    { id: 8, name: 'Shirt', price: 799, category: "Men's Wear", image: 'assets/images/shirt.jpg', description: 'Stylish cotton shirt' },
  ];

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router,
    private route: ActivatedRoute,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    // ✅ Check login state
    const token = localStorage.getItem('token');
    this.isLoggedIn = !!token;

    // ✅ Listen for category changes in URL
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || '';
      this.filterProducts();

      // Scroll to top for smooth UX
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ✅ Filter products dynamically
  filterProducts() {
    if (this.selectedCategory) {
      this.filteredProducts = this.products.filter(
        p => p.category.toLowerCase() === this.selectedCategory.toLowerCase()
      );
    } else {
      this.filteredProducts = this.products; // Show all if no category
    }
  }

  // ✅ Add item to cart (works for guest or logged-in)
  addToCart(item: any) {
    this.cartService.addToCart(item);
    this.snack.open(`${item.name} added to cart!`, 'Close', { duration: 2000 });
  }

  // ✅ Buy now button behavior
  buyNow(item: any) {
    const token = localStorage.getItem('token');
    const isLoggedIn = !!token;

    if (!isLoggedIn) {
      this.snack.open('Please log in to place your order.', 'Close', { duration: 2000 });
      this.router.navigate(['/auth/login']);
      return;
    }

    this.snack.open(`🛍️ Purchase successful for ${item.name}!`, 'Close', { duration: 2500 });

    setTimeout(() => {
      this.router.navigate(['/orders']);
    }, 2500);
  }

  // ✅ Product details
  viewDetails(item: any) {
    this.router.navigate(['/product-detail', item.id]);
  }

  // ✅ Logout
  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/home']);
  }

  // ✅ Checkout button (if you use it)
  placeOrder() {
    if (!this.isLoggedIn) {
      this.snack.open('Please log in to place your order', 'Close', { duration: 2000 });
      this.router.navigate(['/auth/login']);
      return;
    }
    this.router.navigate(['/checkout']);
  }
}
