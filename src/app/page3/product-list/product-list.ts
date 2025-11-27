import { Component } from '@angular/core';
import { Product } from '../cart-service';
import { CartService } from '../cart-service';
import { Input } from '@angular/core';


@Component({
  selector: 'app-product-list',
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  @Input() products: Product[] = [];

  constructor(private cart: CartService) {}

  addToCart(p: Product) {
    this.cart.add(p, 1);
  }
}
