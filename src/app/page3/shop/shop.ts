import { Component,signal,computed } from '@angular/core';
import { Product } from '../cart-service';
import { ProductList } from '../product-list/product-list';
import { Cart } from '../cart/cart';

@Component({
  selector: 'app-shop',
  imports: [ProductList,Cart],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})

export class Shop {

  products: Product[] = [
    { id: 1, name: 'Wireless Headphones', price: 2999, img: 'https://picsum.photos/seed/1/300/300', category: 'Audio' },
    { id: 2, name: 'Mechanical Keyboard', price: 4999, img: 'https://picsum.photos/seed/2/300/300', category: 'Peripherals' },
    { id: 3, name: 'Gaming Mouse', price: 1999, img: 'https://picsum.photos/seed/3/300/300', category: 'Peripherals' },
    { id: 4, name: 'USB-C Hub', price: 1499, img: 'https://picsum.photos/seed/4/300/300', category: 'Accessories' },
    { id: 5, name: 'Portable SSD 1TB', price: 8999, img: 'https://picsum.photos/seed/5/300/300', category: 'Storage' },
  ];


}
