import { Cart } from "../models/cart";
import { Product } from "../models/product";
import { cartReducer } from "./Cart/cart.reducer";
import { productReducer } from "./Product/product.reducer";

export interface AppState {
    products: Product[];
    cart: Cart;
}

export const appReducer = {
    product: productReducer,
    cart: cartReducer
}