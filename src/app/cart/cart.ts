import { Component } from '@angular/core';
import { CartService } from '../services/cart-service';
import { ShopingCartItem } from '../models/shoping-cart-item';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent {
  errorMessage: string | null = null;

  constructor(public cartService: CartService) { }

  get cartItems(): ShopingCartItem[] {
    return this.cartService.getCart();
  }

  removeFromCart(item: ShopingCartItem) {
    this.cartService.remove(item);
    this.errorMessage = null;
  }

  increase(item: ShopingCartItem) {
    const result = this.cartService.increaseQuantity(item);
    if (!result.success) {
      this.errorMessage = result.message || 'Stock insuffisant';
    } else {
      this.errorMessage = null;
    }
  }

  decrease(item: ShopingCartItem) {
    const result = this.cartService.decreaseQuantity(item);
    if (result.success) {
      this.errorMessage = null;
    }
  }

  getImageUrl(item: ShopingCartItem) {
    return item.Item.productImage;
  }

  getTotalPrice(): number {
    return this.cartItems.reduce((total, item) => {
      return total + (item.Item.prouctPrice * item.QuantiteToBuy);
    }, 0);
  }
}
