import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { ShopingCartItem } from '../models/shoping-cart-item';

@Injectable({
  providedIn: 'root'
})

export class CartService {

  cart: ShopingCartItem[] = [];

  getCart(): ShopingCartItem[] {
    return this.cart;
  }

  addToCart(item: ShopingCartItem): { success: boolean; message?: string } {
    const maxStock = item.Item.quantity || 0;
    if (maxStock <= 0) {
      return { success: false, message: 'Produit en rupture de stock' };
    }

    const existing = this.cart.find(p => p.Item.ProductId === item.Item.ProductId);
    if (existing) {
      if (existing.QuantiteToBuy >= maxStock) {
        return { success: false, message: 'Quantité maximale atteinte (stock)' };
      }
      existing.QuantiteToBuy++;
    } else {
      item.QuantiteToBuy = 1;
      this.cart.push(item);
    }
    console.log("Cart now contains:", this.cart);
    return { success: true };
  }

  remove(item: ShopingCartItem) {
    this.cart = this.cart.filter(p => p.Item.ProductId !== item.Item.ProductId);
    console.log('removed ' + item.Item.ProductId + ' from cart!');
  }

  increaseQuantity(item: ShopingCartItem): { success: boolean; message?: string } {
    const item1 = this.cart.find(p => p.Item.ProductId === item.Item.ProductId);
    if (item1) {
      const maxStock = item1.Item.quantity || 0;
      if (item1.QuantiteToBuy >= maxStock) {
        return { success: false, message: 'Stock insuffisant' };
      }
      item1.QuantiteToBuy++;
      return { success: true };
    }
    return { success: false, message: 'Article introuvable' };
  }

  decreaseQuantity(item: ShopingCartItem): { success: boolean; removed?: boolean } {
    const item1 = this.cart.find(p => p.Item.ProductId === item.Item.ProductId);
    if (item1) {
      if (item1.QuantiteToBuy > 1) {
        item1.QuantiteToBuy--;
        return { success: true, removed: false };
      } else {
        this.remove(item);
        return { success: true, removed: true };
      }
    }
    return { success: false, removed: false };
  }
}