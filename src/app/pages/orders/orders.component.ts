import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(private router: Router, private snack: MatSnackBar) {}

  ngOnInit(): void {
    // ✅ Mock Data (replace later with API)
    this.orders = [
      {
        id: '251000001',
        date: new Date(),
        total: 1999,
        status: 'Delivered',
        items: [
          { name: 'Wireless Headphones', qty: 1, price: 1999 }
        ]
      },
      {
        id: '251000002',
        date: new Date(),
        total: 2999,
        status: 'Pending',
        items: [
          { name: 'Smart Watch', qty: 1, price: 2999 }
        ]
      }
    ];
  }

  viewOrder(order: any): void {
    this.snack.open(`Viewing details for Order #${order.id}`, 'Close', { duration: 1500 });
    // Later: Navigate to order details page
  }

  buyAgain(order: any): void {
    this.snack.open(`Reordering items from Order #${order.id}`, 'Close', { duration: 1500 });
    this.router.navigate(['/product-list']);
  }
}
