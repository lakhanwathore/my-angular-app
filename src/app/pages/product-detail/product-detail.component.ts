import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  product: any;

  products = [
    { id: 1, name: 'Wireless Headphones', price: 1999, image: 'assets/images/headphones.jpg', description: 'Crystal clear sound' },
    // { id: 2, name: 'Smart Watch', price: 2999, image: 'assets/images/smartwatch.jpg', description: 'Track your fitness goals' },
    // { id: 3, name: 'Bluetooth Speaker', price: 1499, image: 'assets/images/speaker.jpg', description: 'Powerful bass and clear sound' },
    // { id: 4, name: 'Gaming Mouse', price: 999, image: 'assets/images/mouse.jpg', description: 'Ergonomic and responsive' }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.products.find(p => p.id === id);
  }
}
