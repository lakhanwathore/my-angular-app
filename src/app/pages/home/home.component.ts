import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {

  snackBar: any;
  // ✅ Inject router into the constructor
  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit(): void {}
  

  categories = [
    { name: 'Electronics', image: 'assets/images/Electronics.jpg' },
    { name: 'Sports', image: 'assets/images/Sportsatm.jpg' },
    { name: 'Furniture', image: 'assets/images/Furnitureatm.jpg' },
    { name: "Men's Wear", image: 'assets/images/MensWearatm.jpg' },
    { name: "Women's Wear", image: 'assets/images/WomensWearatm.jpg' },
    { name: 'Child Wear', image: 'assets/images/ChildWearatm.jpg' },
    { name: 'Shoes', image: 'assets/images/Shoesatm.jpg' },
    { name: 'Jackets', image: 'assets/images/Jacketsatm.jpg' },
    { name: 'Scooters', image: 'assets/images/Scootersatm.jpg' },
    { name: 'Books', image: 'assets/images/Booksatm.jpg' },
    
  ];

  products = [
    { name: 'Samsung Galaxy S23', image: 'assets/images/s23.jpg', price: 74999 },
    { name: 'HP Pavilion Laptop', image: 'assets/images/hp.jpg', price: 59999 },
    { name: 'Sony Headphones', image: 'assets/images/sony.jpg', price: 7999 },
    { name: 'Samsung Galaxy S23', image: 'assets/images/s23.jpg', price: 74999 },
    { name: 'Sony Headphones', image: 'assets/images/sony.jpg', price: 7999 }
  ];


  // ✅ Correct property name (router, not Routes)
   goToProducts(category?: string) {
    if (category) {
      this.router.navigate(['/product-list'], { queryParams: { category } });
    } else {
      this.router.navigate(['/product-list']);
    }
  }
}


