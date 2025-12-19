
export class Product {
  
    private _productID!: number;
    private _productTitle!: string;
    private _prouctPrice!: number;
    private _productImage: string ="";
    private _category: string = "";
    private _details: string = "";
    private _quantity: number = 0;


    
    public get ProductId() : number {
        return  this._productID
    }
    
    
    public set ProductId(v : number) {
        this._productID = v;
    }
    

    public get productTitle(): string {
        return this._productTitle;
    }
    public set productTitle(value: string) {
        this._productTitle = value;
    }
    public get prouctPrice(): number {
        return this._prouctPrice;
    }
    public set prouctPrice(value: number) {
        this._prouctPrice = value;
    }

    public get productImage(): string {
        return this._productImage;
    }
    public set productImage(value: string) {
        this._productImage = value;
    }

    public get category(): string {
        return this._category;
    }
    public set category(value: string) {
        this._category = value;
    }

    public set quantity(value: number) {
        this._quantity = value;
    }
    public get quantity(): number {
        return this._quantity;

    }
    public get details(): string {
        return this._details;
    }
    public set details(value: string) {
        this._details = value;
    }
   
   


constructor(  _productID: number, _prouctPrice:number,_productTitle: string, _productImage: string ,
     _category: string,_details: string ,_quantity: number) {
        this._productID = _productID;
        this._prouctPrice = _prouctPrice;
        this._productTitle = _productTitle;
        this._productImage = _productImage;
        this._category = _category;
        this._details = _details;
        this._quantity = _quantity;
    }
    

}



