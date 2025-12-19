import { Component, OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../services/product';
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart-service';
import { RouterModule } from '@angular/router';
import { ShopingCartItem } from '../models/shoping-cart-item';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details-component.html',
  styleUrls: ['./product-details-component.css'],
  standalone: true
})
export class ProductDetailsComponent implements OnInit {
  Product: Product | undefined;
  productId!: number ;

  constructor(
    private route: ActivatedRoute,
    private ProductService: ProductService,
    private cartService: CartService,
    private router: Router
  ) { }

  ngOnInit() {
    
    this.route.paramMap.subscribe( params => {

        if(params.get("id")){

         this.productId = Number(params.get("id"));

        }
    });
    console.log('Product ID from route:', this.productId);

    this.Product = this.ProductService.getProductById(this.productId);

    if (!this.Product) {
      console.warn('Produit introuvable pour ID:', this.productId);
    }
  }

  addToCart() {
    if (this.Product) {
      const result = this.cartService.addToCart(new ShopingCartItem(this.Product,0));
      if (!result.success) {
        alert(result.message || 'Stock insuffisant');
        return;
      }
      this.router.navigate(['/cart']);
    }
  }
}