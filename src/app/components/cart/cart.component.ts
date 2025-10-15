import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {
  constructor(public cartService: CartService) {}

  increaseQuantity(product: any): void {
    this.cartService.updateQuantity(product.id, (product.quantity || 0) + 1);
  }

  decreaseQuantity(product: any): void {
    if ((product.quantity || 0) > 1) {
      this.cartService.updateQuantity(product.id, (product.quantity || 0) - 1);
    } else {
      this.cartService.removeFromCart(product.id);
    }
  }
}