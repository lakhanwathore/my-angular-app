import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from 'src/app/services/product.service';
import { CartService } from 'src/app/services/cart.service';
import { OrderService } from 'src/app/services/order.service';
import { AuthService } from 'src/app/services/auth.service';
import { Product } from 'src/app/models/product.model';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  isLoggedIn = false;

  // ✅ Dynamic price fields
  oldPrice: number = 0;
  discountPercentage: number = 0;

  // ✅ Delivery fields
  enteredPincode: string = '';
  pincodeMessage: string = '';
  pincodeAvailable: boolean = false;

  // ✅ For dynamic specification table
  objectKeys = Object.keys;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) return;

    // ✅ Fetch product dynamically from MongoDB
    this.productService.getById(id).subscribe({
      next: (data) => {
        this.product = data;
        console.log('🟢 Product loaded:', data);

        // ✅ Once product is loaded, calculate price and discount
        this.oldPrice = Math.round(this.product.price * 1.2);
        this.discountPercentage = Math.round(
          ((this.oldPrice - this.product.price) / this.oldPrice) * 100
        );
      },
      error: (err) => {
        console.error('❌ Error fetching product:', err);
        this.snack.open('Error loading product details', 'Close', { duration: 2500 });
      }
    });

    // ✅ Check if user is logged in
    const token = localStorage.getItem('token');
    this.isLoggedIn = !!token;
  }

  // 🛒 Add to Cart
  addToCart(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product);
    this.snack.open(`${this.product.name} added to cart!`, 'Close', { duration: 2000 });
  }

  // 🛍️ Buy Now
  buyNow(): void {
    if (!this.product) return;

    if (!this.isLoggedIn) {
      this.snack.open('Please log in to place your order.', 'Close', { duration: 2000 });
      this.router.navigate(['/auth/login']);
      return;
    }

    const order = {
      id: Date.now(),
      date: new Date().toLocaleString('en-GB', { hour12: true }),
      total: this.product.price,
      items: [this.product]
    };

    this.orderService.addOrder(order);
    this.snack.open(`🛍️ Purchase successful for ${this.product.name}!`, 'Close', { duration: 2500 });
    setTimeout(() => this.router.navigate(['/orders']), 2500);
  }

  // 📦 Verify delivery availability
  verifyPincode(): void {
    const serviceablePincodes = ['400001', '411001', '500001', '600001'];

    if (this.enteredPincode.length !== 6) {
      this.pincodeAvailable = false;
      this.pincodeMessage = '❌ Please enter a valid 6-digit pincode.';
      return;
    }

    if (serviceablePincodes.includes(this.enteredPincode)) {
      this.pincodeAvailable = true;
      this.pincodeMessage = '✅ Delivery available to this location.';
    } else {
      this.pincodeAvailable = false;
      this.pincodeMessage = '🚫 Sorry, delivery not available to this pincode.';
    }
  }
}
