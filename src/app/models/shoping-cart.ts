
import { ShopingCartItem } from './shoping-cart-item';

export class ShopingCart {

  itemsProduct: Array<ShopingCartItem>;
  total: number;

  
  public set Total(v : number) {
    this.total = v;
  }
  
  public get Total() : number {
    return this.total;
  }
  

  public set items(v : Array<ShopingCartItem>) {
    this.itemsProduct = v;
  }

  public get items() : Array<ShopingCartItem> {
    return this.itemsProduct;
  }
  

  constructor() {
    this.itemsProduct = [];
    this.total = 0;
  }



}

