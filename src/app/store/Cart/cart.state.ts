import { Cart } from "../../models/cart";

export interface cartState {
    cart: Cart;
}

export const initialCartState: cartState = {
    cart: {
        products: [],
        totalPrice: 0
    }
};