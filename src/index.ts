import { Category } from "./types/category"; 
import { Product } from "./types/product";
import { User } from "./models/user";
import Cart from "./services/cart";

const eletronicos: Category = { id: 1, name: "Eletrônicos" };
const mouse: Product = { id: 101, name: "Mouse Gamer", price: 150.00, category: eletronicos };
const teclado: Product = { id: 102, name: "Teclado Mecânico", price: 300.00, category: eletronicos };

const cart = new Cart();
cart.addItem(mouse, 1);
cart.addItem(mouse, 2); 
cart.addItem(teclado, 1);

console.log(`Quantidade total dos itens: ${cart.getTotalItens()}`); 
console.log(`Preço final: R$ ${cart.getFinalPrice()}`); 

const admin: User = {
  id: 1,
  username: "admin_user",
  email: "adm@loja.com",
  role: "ADMIN"
};
console.log(`Usuário: ${admin.username} | Role: ${admin.role} | Email: ${admin.email}`);
