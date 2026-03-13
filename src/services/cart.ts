import { Product } from "../types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

 export default class Cart{
    constructor(public listProduct: CartItem[] = []){}

    addItem(product:Product, quantity:number): void {
     const exists=  this.listProduct.some(item => item.product.id === product.id);

           if (exists){
            const itemIndex = this.listProduct.findIndex(item => item.product.id === product.id);
            this.listProduct[itemIndex].quantity += quantity;
           } else {
              this.listProduct.push({product, quantity}); 
           }
        }
              
    public getTotalItens(): number {
        return this.listProduct.reduce((total, item) => total + item.quantity, 0);
    }
    public getFinalPrice(): number {
        return this.listProduct.reduce((total, item) => { return total + (item.product.price * item.quantity)}, 0);
    }
  }

