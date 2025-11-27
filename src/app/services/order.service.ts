import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private storageKey = 'orders';

  /** ✅ Get all saved orders */
  getOrders(): any[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  /** ✅ Save a new order */
  addOrder(order: any): void {
    const orders = this.getOrders();
    orders.push(order);
    localStorage.setItem(this.storageKey, JSON.stringify(orders));
  }

  /** ✅ Clear all orders (optional) */
  clearOrders(): void {
    localStorage.removeItem(this.storageKey);
  }

  updateOrder(updatedOrder: any) {
  let orders = JSON.parse(localStorage.getItem('orders') || '[]');
  const index = orders.findIndex((o: any) => o.id === updatedOrder.id);
  if (index !== -1) {
    orders[index] = updatedOrder;
    localStorage.setItem('orders', JSON.stringify(orders));
  }
}

}
