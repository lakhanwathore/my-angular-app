import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  cartCount = 0;
  activeCategory = '';
  selectedSubCategory: string = '';
  isMobileMenuOpen = false;

  // 🧩 Categories with subcategories
  categories = [
    {
      name: 'Electronics',
      subcategories: ['Mobiles', 'Laptops', 'Headphones', 'TVs']
    },
    {
      name: 'Sports',
      subcategories: ['Cricket', 'Football', 'Badminton', 'Cycling']
    },
    {
      name: 'Furniture',
      subcategories: ['Sofa', 'Bed', 'Chair', 'Table']
    },
    {
      name: "Men's Wear",
      subcategories: ['Shirts', 'Trousers', 'Jeans', 'Jackets']
    },
    {
      name: "Women's Wear",
      subcategories: ['Sarees', 'Tops', 'Kurtis', 'Lehengas']
    },
    {
      name: "Child Wear",
      subcategories: ['T-shirts', 'Shorts', 'School Uniform']
    },
    {
      name: 'Shoes',
      subcategories: ['Sports Shoes', 'Formal Shoes', 'Sneakers']
    },
    {
      name: 'Jackets',
      subcategories: ['Leather Jackets', 'Winter Jackets']
    },
    {
      name: 'Scooters',
      subcategories: ['Electric Scooters', 'Gearless Scooters']
    }
  ];

  constructor(
    private auth: AuthService,
    private cart: CartService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // 🔹 Watch login state
    this.auth.loggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });

    // 🔹 Watch cart updates
    this.cart.cartItems$.subscribe(items => {
      this.cartCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
    });

    // 🔹 Watch query param for highlighting current subcategory
    this.route.queryParams.subscribe(params => {
      this.selectedSubCategory = params['category'] || '';
    });
  }

  // ✅ Logout
  logout() {
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }

  // ✅ Toggle mobile menu (optional)
  toggleMenu(forceClose?: boolean) {
    if (forceClose === true) {
      this.isMobileMenuOpen = false;
    } else {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }
  }

  // ✅ Handle subcategory click (no full reload)
  onCategorySelect(sub: string) {
    this.selectedSubCategory = sub;
    this.router.navigate(['/product-list'], {
      queryParams: { category: sub },
      queryParamsHandling: 'merge' // keeps route active, avoids re-render
    });
  }
}
