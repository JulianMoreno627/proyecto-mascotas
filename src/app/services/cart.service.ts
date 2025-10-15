import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly storageKey = 'cart';
  private cartItems: any[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.loadCart();
  }

  addToCart(product: any): void {
    const existingItem = this.cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 0) + 1;
    } else {
      this.cartItems.push({ ...product, quantity: 1 });
    }
    
    this.saveCart();
  }

  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.saveCart();
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity > 0 ? quantity : 1;
      this.saveCart();
    }
  }

  getCartItems(): any[] {
    return this.cartItems;
  }

  getTotalItems(): number {
    return this.cartItems.reduce((total, item) => total + (item.quantity || 0), 0);
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => total + (item.price * (item.quantity || 0)), 0);
  }

  clearCart(): void {
    this.cartItems = [];
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.storageKey);
    }
  }

  private saveCart(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.cartItems));
    }
  }

  private loadCart(): void {
    if (isPlatformBrowser(this.platformId)) {
      const cartData = localStorage.getItem(this.storageKey);
      this.cartItems = cartData ? JSON.parse(cartData) : [];
    }
  }
}