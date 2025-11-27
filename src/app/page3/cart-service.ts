import { Injectable,signal,computed, effect } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number; // in INR (or your currency)
  img?: string;
  category?: string;
}
export interface CartItem {
  product: Product;
  qty: number;
}

@Injectable({
  providedIn: 'root'
})


export class CartService {
  private _items = signal<CartItem[]>(this._loadFromStorage());

  // expose readonly signal to consumers
  items = this._items.asReadonly();

  // computed: total price
  total = computed(() =>
    this._items().reduce((s:any, it: { product: { price: number; }; qty: number; }) => s + it.product.price * it.qty, 0)
  );

  // computed: total quantity
  totalQty = computed(() =>
    this._items().reduce((s: any, it: { qty: any; }) => s + it.qty, 0)
  );

  // add product: if exists increase qty, else push
  add(product: Product, qty = 1) {
    this._items.update((items: any) => {
      const copy = [...items];
      const idx = copy.findIndex(i => i.product.id === product.id);
      if (idx > -1) {
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
      } else {
        copy.push({ product, qty });
      }
      return copy;
    });
  }

  // remove product completely
  remove(productId: number) {
    this._items.update((items: any[]) => items.filter((i: { product: { id: number; }; }) => i.product.id !== productId));
  }

  // update quantity (set)
  setQty(productId: number, qty: number) {
    if (qty <= 0) {
      this.remove(productId);
      return;
    }
    this._items.update((items: any[]) =>
      items.map((i: { product: { id: number; }; }) => i.product.id === productId ? { ...i, qty } : i)
    );
  }

  // clear cart
  clear() {
    this._items.set([]);
  }

  // persist to localStorage using effect
  constructor() {
    effect(() => {
      try {
        localStorage.setItem('cart_items', JSON.stringify(this._items()));
      } catch (e) {
        // ignore storage errors
      }
    });
  }

  // helper to load
  private _loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem('cart_items');
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CartItem[];
      // basic validation: ensure product keys exist
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
