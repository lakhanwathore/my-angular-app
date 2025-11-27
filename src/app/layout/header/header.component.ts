import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';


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
  showCategoryBar = true;
  searchQuery = '';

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
    },
    {
      name: 'Books',
      subcategories: ['Fiction', 'Non-Fiction', 'Educational', 'Comics']
    }
  ];

  constructor(
    private auth: AuthService,
    private cart: CartService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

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

    // ✅ Hide category bar on specific routes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const hiddenRoutes = [
          '/auth/login',
          '/auth/register',
          '/orders',
          '/profile'
        ];
        this.showCategoryBar = !hiddenRoutes.some(route =>
          event.url.startsWith(route)
        );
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
  onCategorySelect(category: string, subcategory?: string) {
    if (subcategory) {
      this.router.navigate(['/product-list'], {
        queryParams: { category, subcategory }
      });
    } else {
      this.router.navigate(['/product-list'], {
        queryParams: { category }
      });
    }
  }

  onSearch() {
    if (this.searchQuery.trim()) {
      // Navigate to product list with search query as parameter
      this.router.navigate(['/product-list'], { queryParams: { search: this.searchQuery } });
    }
  }
}
