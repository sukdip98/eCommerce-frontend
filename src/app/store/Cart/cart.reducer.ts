import { createReducer } from "@ngrx/store";
import { Cart } from "../../models/cart";
import { initialCartState } from "./cart.state";

export const _cartReducer = createReducer(initialCartState.cart);
export function cartReducer(state: Cart | undefined, action: any): Cart {
    return _cartReducer(state, action);
}