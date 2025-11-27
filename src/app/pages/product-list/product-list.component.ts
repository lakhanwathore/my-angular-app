import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OrderService } from 'src/app/services/order.service';
import { ProductService } from 'src/app/services/product.service';




@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})

export class ProductListComponent implements OnInit {

  userName = 'Lakhan';
  isLoggedIn = false;
  selectedCategory: string = '';
  selectedSubCategory: string = ''; // ✅ Added missing property
  filteredProducts: any[] = [];


  // Product List coming from mongo bd api call
  products: any[] = [];

  // // 🛍️ Product List
  // products = [
  //   // 🔹 Electronics
  //   { id: 1, name: 'Wireless Headphones', price: 1999, category: 'Electronics', subcategory: 'Headphones', image: 'assets/images/headphones.jpg', description: 'Crystal clear sound' },
  //   { id: 2, name: 'iPhone 17 Pro', price: "129,999", category: 'Electronics', subcategory: 'Mobiles', image: 'assets/images/iphone.jpg', description: 'Track your fitness goals' },
  //   { id: 3, name: 'Macbook Pro', price: 45000, category: 'Electronics', subcategory: 'Laptops', image: 'assets/images/Laptops.jpg', description: 'High-performance laptop for professionals' },
  //   { id: 4, name: '4K Ultra HD TV', price: 100499, category: 'Electronics', subcategory: 'TVs', image: 'assets/images/TVs.jpg', description: 'Ultra HD display with rich colors' },

  //   // 🔹 Sports
  //   { id: 5, name: 'Cricket Bat', price: 2499, category: 'Sports', subcategory: 'Cricket', image: 'assets/images/bat.jpg', description: 'Professional grade bat' },
  //   { id: 6, name: 'Football', price: 899, category: 'Sports', subcategory: 'Football', image: 'assets/images/football.jpg', description: 'Durable and high-quality football' },
  //   { id: 7, name: 'Badminton Racket', price: 1000, category: 'Sports', subcategory: 'Badminton', image: 'assets/images/Badminton.jpg', description: 'Lightweight and strong badminton racket' },
  //   { id: 8, name: 'Cycling Helmet', price: 2000, category: 'Sports', subcategory: 'Cycling', image: 'assets/images/Cycling.jpg', description: 'Safety and comfort for every ride' },

  //   // 🔹 Furniture
  //   { id: 9, name: 'Luxury Sofa', price: 20000, category: 'Furniture', subcategory: 'Sofa', image: 'assets/images/Sofa.jpg', description: 'Comfortable and stylish sofa' },
  //   { id: 10, name: 'Wooden Bed', price: 15000, category: 'Furniture', subcategory: 'Bed', image: 'assets/images/Bed.jpg', description: 'King size solid wood bed' },
  //   { id: 11, name: 'Dining Chair', price: 3500, category: 'Furniture', subcategory: 'Chair', image: 'assets/images/Chair.jpg', description: 'Elegant wooden dining chair' },
  //   { id: 12, name: 'Study Table', price: 5000, category: 'Furniture', subcategory: 'Table', image: 'assets/images/Table.jpg', description: 'Spacious study and work table' },

  //   // 🔹 Men's Wear
  //   { id: 13, name: 'Formal Shirt', price: 1200, category: "Men's Wear", subcategory: 'Shirts', image: 'assets/images/Shirts.jpg', description: 'Premium cotton formal shirt' },
  //   { id: 14, name: 'Slim Fit Trousers', price: 1500, category: "Men's Wear", subcategory: 'Trousers', image: 'assets/images/Trousers.jpg', description: 'Stylish slim fit trousers' },
  //   { id: 15, name: 'Blue Denim Jeans', price: 1800, category: "Men's Wear", subcategory: 'Jeans', image: 'assets/images/Jeans.jpg', description: 'Stretchable and comfortable jeans' },
  //   { id: 16, name: 'Leather Jacket', price: 3000, category: "Men's Wear", subcategory: 'Jackets', image: 'assets/images/Jackets.jpg', description: 'Classic leather jacket for men' },

  //   // 🔹 Women's Wear
  //   { id: 17, name: 'Designer Saree', price: 2500, category: "Women's Wear", subcategory: 'Sarees', image: 'assets/images/Sarees.jpg', description: 'Elegant traditional saree' },
  //   { id: 18, name: 'Trendy Top', price: 999, category: "Women's Wear", subcategory: 'Tops', image: 'assets/images/Tops.jpg', description: 'Stylish western top' },
  //   { id: 19, name: 'Cotton Kurti', price: 1299, category: "Women's Wear", subcategory: 'Kurtis', image: 'assets/images/Kurtis.jpg', description: 'Comfortable daily wear kurti' },
  //   { id: 20, name: 'Bridal Lehenga', price: 4500, category: "Women's Wear", subcategory: 'Lehengas', image: 'assets/images/Lehengas.jpg', description: 'Elegant bridal lehenga' },

  //   // 🔹 Child Wear
  //   { id: 21, name: 'Kids T-shirt', price: 499, category: 'Child Wear', subcategory: 'T-shirts', image: 'assets/images/T-shirts.jpg', description: 'Soft cotton kids t-shirt' },
  //   { id: 22, name: 'Kids Shorts', price: 599, category: 'Child Wear', subcategory: 'Shorts', image: 'assets/images/Shorts.jpg', description: 'Comfortable summer shorts' },
  //   { id: 23, name: 'School Uniform', price: 999, category: 'Child Wear', subcategory: 'School Uniform', image: 'assets/images/SchoolUniform.jpg', description: 'Durable school uniform set' },

  //   // 🔹 Shoes
  //   { id: 24, name: 'Sports Shoes', price: 2000, category: 'Shoes', subcategory: 'Sports Shoes', image: 'assets/images/SportsShoes.jpg', description: 'Perfect for running and workouts' },
  //   { id: 25, name: 'Formal Shoes', price: 2200, category: 'Shoes', subcategory: 'Formal Shoes', image: 'assets/images/FormalShoes.jpg', description: 'Elegant leather formal shoes' },

  //   // 🔹 Jackets
  //   { id: 26, name: 'Leather Jacket', price: 2500, category: 'Jackets', subcategory: 'Leather Jackets', image: 'assets/images/LeatherJackets.jpg', description: 'Stylish leather jacket for winter' },
  //   { id: 27, name: 'Winter Jacket', price: 2800, category: 'Jackets', subcategory: 'Winter Jackets', image: 'assets/images/WinterJackets.jpg', description: 'Warm and cozy winter jacket' },

  //   // 🔹 Scooters
  //   { id: 28, name: 'Electric Scooter', price: 55000, category: 'Scooters', subcategory: 'Electric Scooters', image: 'assets/images/ElectricScooters.jpg', description: 'Eco-friendly electric scooter' },
  //   { id: 29, name: 'Gearless Scooter', price: 45000, category: 'Scooters', subcategory: 'Gearless Scooters', image: 'assets/images/GearlessScooters.jpg', description: 'Stylish and smooth gearless scooter' },

  //   // 🔹 Books
  //   { id: 30, name: 'The Power of Habit', price: 499, category: 'Books', subcategory: 'Non-Fiction', image: 'assets/images/Books/PowerOfHabit.jpg', description: 'A guide to building better habits and success' },
  //   { id: 31, name: 'Harry Potter and the Sorcerer’s Stone', price: 699, category: 'Books', subcategory: 'Fiction', image: 'assets/images/Books/HarryPotter.jpg', description: 'Magical adventure by J.K. Rowling' },
  //   { id: 32, name: 'Introduction to Algorithms', price: 1599, category: 'Books', subcategory: 'Educational', image: 'assets/images/Books/Algorithms.jpg', description: 'Comprehensive textbook for computer science students' },
  //   { id: 33, name: 'Marvel Avengers Comic', price: 299, category: 'Books', subcategory: 'Comics', image: 'assets/images/Books/AvengersComic.jpg', description: 'Exciting superhero comic collection' }
  // ];



  constructor(
    private productService: ProductService,
    private authService: AuthService,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private route: ActivatedRoute,
    private snack: MatSnackBar
  ) { }

  ngOnInit(): void {
    // ✅ Check login state
    const token = localStorage.getItem('token');
    this.isLoggedIn = !!token;

    // 🟢 Load products from backend first
    this.loadProducts();

    // ✅ Watch query params (category & subcategory)
    this.route.queryParams.subscribe(params => {
      this.selectedCategory = params['category'] || '';
      this.selectedSubCategory = params['subcategory'] || '';
      const searchQuery = params['search'] ? params['search'].toLowerCase() : '';
      // Apply filtering
      this.filterProducts(searchQuery);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ✅ Filter products
filterProducts(searchQuery: string = '') {
  let filtered = this.products;

  // ✅ Filter by category & subcategory
  if (this.selectedCategory && this.selectedSubCategory) {
    filtered = filtered.filter(
      p =>
        p.category.toLowerCase() === this.selectedCategory.toLowerCase() &&
        p.subcategory.toLowerCase() === this.selectedSubCategory.toLowerCase()
    );
  } else if (this.selectedCategory) {
    filtered = filtered.filter(
      p => p.category.toLowerCase() === this.selectedCategory.toLowerCase()
    );
  }

  // ✅ Apply search filter (by product name or description)
  if (searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchQuery) ||
      (p.description && p.description.toLowerCase().includes(searchQuery))
    );
  }

  this.filteredProducts = filtered;

  if (this.filteredProducts.length === 0) {
    console.warn('No products found for this filter/search.');
  }
}



  // ✅ Add to cart
  addToCart(item: any) {
    this.cartService.addToCart(item);
    this.snack.open(`${item.name} added to cart!`, 'Close', { duration: 2000 });
  }

  // ✅ Buy Now
  buyNow(item: any) {
    if (!this.isLoggedIn) {
      this.snack.open('Please log in to place your order.', 'Close', { duration: 2000 });
      this.router.navigate(['/auth/login']);
      return;
    }

    const order = {
      id: Date.now(),
      date: new Date().toLocaleString('en-GB', { hour12: true }), // ✅ dd/mm/yyyy
      total: item.price, // ✅ total matches HTML binding
      items: [item] // ✅ array of items for getItemCount()
    };

    // ✅ Save order to localStorage
    this.orderService.addOrder(order);

    // ✅ Show success message
    this.snack.open(`🛍️ Purchase successful for ${item.name}!`, 'Close', { duration: 2500 });

    // ✅ Redirect to Orders page after short delay
    setTimeout(() => this.router.navigate(['/orders']), 2500);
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

  // ✅ Checkout
  placeOrder() {
    if (!this.isLoggedIn) {
      this.snack.open('Please log in to place your order', 'Close', { duration: 2000 });
      this.router.navigate(['/auth/login']);
      return;
    }
    this.router.navigate(['/checkout']);
  }



  loadProducts() {
    this.productService.getAll().subscribe({
      next: (data) => {
        this.products = data;
        this.filterProducts(); // apply filters if category/subcategory active
        console.log('✅ Products loaded from MongoDB:', data);
      },
      error: (err) => {
        console.error('❌ Error fetching products:', err);
        this.snack.open('Error loading products. Please try again.', 'Close', { duration: 3000 });
      }
    });
  }

}



