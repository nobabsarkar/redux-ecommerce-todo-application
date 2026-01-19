/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state: any, action) => {
      const existingProduct = state.find(
        (product: any) => product.productId === action.payload.id,
      );
      if (existingProduct) {
        alert("Product already exists in the cart");
      } else {
        state.push({
          ...action.payload,
          id: Date.now(),
          quantity: 1,
          productId: action.payload.id,
        });
      }
    },

    increaseQuantity: (state, action: any) => {
      const product: any = state.find(
        (product: any) => product.id === action.payload,
      );
      if (product) {
        product.quantity++;
      }
    },

    decreaseQuantity: (state, action: any) => {
      const product: any = state.find(
        (product: any) => product.id === action.payload,
      );
      if (product && product.quantity > 1) {
        product.quantity--;
      }
    },

    removeFromCart: (state: any, action) => {
      return state.filter((product: any) => product.id !== action.payload);
    },
  },
});

export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart } =
  cartSlice.actions;
export default cartSlice.reducer;
