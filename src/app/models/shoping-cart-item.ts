import { Product } from './product';

export class ShopingCartItem {

    private item!: Product;
    private _quantitytobuy!: number;

    
    public get Item() : Product {
        return this.item;
    }
    
    
    
    public set Item(v : Product) {
        this.item = v;
    }
    

    public get QuantiteToBuy() : number {
        return this._quantitytobuy;
    }
    
    
    public set QuantiteToBuy(v : number) {
        this._quantitytobuy = v;
    }
    

    constructor(item:Product,_quantitytobuy:number) {
 
         this.item = item;
         this._quantitytobuy = _quantitytobuy;
    }



}
