import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';

declare var Razorpay: any;

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  orders: any[] = [];

  constructor(
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.orders = this.orderService.getOrders();
    console.log('📦 Orders loaded:', this.orders);
  }

  // ✅ View Details
  viewOrder(order: any): void {
    console.log('🧾 Viewing order:', order);
    this.router.navigate(['/order-details'], { state: { order } });
  }

  // ✅ Product Detail
  openProduct(item: any): void {
    this.router.navigate(['/product-detail', item.id]);
  }

  // ✅ Razorpay Payment Integration
  payNow(order: any): void {
    if (!order.total) {
      alert('Order total missing. Please try again.');
      return;
    }

    const options: any = {
      key: 'rzp_test_1234567890abcd', // Replace with your Razorpay Test Key
      amount: order.total * 100,
      currency: 'INR',
      name: 'RamLakhan Store',
      description: 'Order Payment',
      image: 'assets/logo.png',
      handler: (response: any) => {
        console.log('✅ Payment successful:', response);
        this.updateOrderStatus(order.id, 'Order Confirmed');
        alert('Payment Successful! Order Confirmed.');
        this.simulateDeliveryProgress(order); // ✅ start live tracking
      },
      prefill: {
        name: 'Lakhan M Wathore',
        email: 'lakhan@example.com',
        contact: '9876543210'
      },
      theme: {
        color: '#1976d2'
      }
    };

    const rzp = new Razorpay(options);
    rzp.open();

    rzp.on('payment.failed', (response: any) => {
      console.error('❌ Payment failed:', response.error);
      alert('Payment failed. Please try again.');
    });
  }

  // ✅ Update Status Function
  updateOrderStatus(orderId: number, newStatus: string): void {
    const orderIndex = this.orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
      this.orders[orderIndex].status = newStatus;
      this.orderService.updateOrder(this.orders[orderIndex]);
      console.log('📝 Status Updated:', newStatus);
    }
  }

  // ✅ Simulate Delivery Progress (automated updates)
  simulateDeliveryProgress(order: any): void {
    const stages = [
      'Order Confirmed',
      'Dispatched',
      'Out for Delivery',
      'Delivered'
    ];

    let index = 0;

    const interval = setInterval(() => {
      if (index < stages.length) {
        const currentStage = stages[index];
        this.updateOrderStatus(order.id, currentStage);
        console.log(`🚚 Status Updated → ${currentStage}`);

        // ✅ When Delivered, trigger OTP confirmation
        if (currentStage === 'Delivered') {
          clearInterval(interval);
          this.verifyDeliveryOTP(order);
        }

        index++;
      } else {
        clearInterval(interval);
      }
    }, 5000); // updates every 5 seconds
  }

  // ✅ OTP Verification for Final Delivery
  verifyDeliveryOTP(order: any): void {
    const generatedOTP = Math.floor(1000 + Math.random() * 9000).toString();
    console.log(`🔐 OTP for delivery: ${generatedOTP}`);
    alert(`Delivery OTP for Order #${order.id}: ${generatedOTP}`);

    const enteredOTP = prompt('Enter Delivery OTP to confirm delivery:');

    if (enteredOTP === generatedOTP) {
      this.updateOrderStatus(order.id, 'Delivered');
      alert('✅ Delivery confirmed successfully!');
    } else {
      alert('❌ Invalid OTP. Delivery not confirmed.');
    }
  }

  // ✅ Item count helper
  getItemCount(items: any[]): number {
    return items.reduce((sum, item) => sum + (item.quantity || 1), 0);
  }
}
