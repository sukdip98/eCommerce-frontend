import { createReducer } from "@ngrx/store"
import { initialProductState } from "./product.state"

const _productReducer = createReducer(initialProductState);

import { Action } from "@ngrx/store";
import { ProductState } from "./product.state";

export function productReducer(state: ProductState | undefined, action: Action) {
    return _productReducer(state, action);
}