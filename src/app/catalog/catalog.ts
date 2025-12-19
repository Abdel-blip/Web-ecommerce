import { Component, OnInit, Pipe, PipeTransform } from '@angular/core';
import { CommonModule, NgFor, NgIf, DecimalPipe } from '@angular/common';
import { Product } from '../models/product';
import { ProductService } from '../services/product';
import { Router, RouterModule } from '@angular/router';

@Pipe({
  name: 'categoryFilter',
  standalone: true
})
export class CategoryFilterPipe implements PipeTransform {
  transform(products: any[], category: string): any[] {
    if (category === 'all' || !category) {
      return products;
    }
    return products.filter(
      product => product.category?.toLowerCase() === category.toLowerCase()
    );
  }
}

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.html',
  imports: [NgIf, NgFor, CommonModule, DecimalPipe, CategoryFilterPipe, RouterModule],
  styleUrls: ['./catalog.css'],
  standalone: true,

})

export class CatalogComponent implements OnInit {
  availableproducts: Product[] = [];
  constructor(private ProductService: ProductService,
    private router: Router) { }
  ngOnInit(): void {
    this.availableproducts = this.ProductService.getAvailableProducts();
  }
  buyProduct(product: Product): void {
    console.log('Produit acheté :', product);

  }


  test() {
    console.log('Test OK');
  }
  selectedCategory: string = 'all';

  setCategory(cat: string) {
    this.selectedCategory = cat;
    console.log('Catégorie sélectionnée :', cat);
  }

  goToDetails(productId: number) {
    this.router.navigate(['/product-details', productId]);
  }


}




