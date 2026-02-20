export const UPDATE_CART = "UPDATE_CART"
export const CLEAR_CART = "CLEAR_CART"
export const ADD_TO_CART = "ADD_TO_CART";
export const UPDATE_QUANTITY_2_BACKEND = "UPDATE_QUANTITY_2_BACKEND";


export const updateCart = (cartData) => {
    return { 
        type: UPDATE_CART, 
        payload: cartData 
    };
};

export const addProdToCartAction = ( productId, quantity) => ({
    type: ADD_TO_CART,
    payload: { productId, quantity },
  });

export const clearCart = () => {
    return { type: CLEAR_CART };
};

export const updateQuantity2BackendAction = (cartData) =>({
    type: UPDATE_QUANTITY_2_BACKEND,
    payload: cartData,
});