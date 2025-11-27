import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart-service';


@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})

export class Cart {
  // convenience getters (signals)
  items;
  total;
  totalQty;

  constructor(public cart: CartService) {
    this.items = this.cart.items;
    this.total = this.cart.total;
    this.totalQty = this.cart.totalQty;
  }

  increase(itemId: number) {
    const found = this.items().find((i: { product: { id: number; }; }) => i.product.id === itemId);
    if (found) this.cart.setQty(itemId, found.qty + 1);
  }
  decrease(itemId: number) {
    const found = this.items().find((i: { product: { id: number; }; }) => i.product.id === itemId);
    if (found) this.cart.setQty(itemId, found.qty - 1);
  }
  remove(itemId: number) {
    this.cart.remove(itemId);
  }
  clear() {
    this.cart.clear();
  }
}
