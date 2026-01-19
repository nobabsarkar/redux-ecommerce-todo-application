import { createSlice } from "@reduxjs/toolkit";

// type TProduct = {
//   id: number;
//   name: string;
//   price: number;
//   date: string;
//   image: string;
// };

// type TInitialState = {
//   products: TProduct[];
// };

// const initialState: TInitialState = {
//   products: [],
// };

const initialState = [
  {
    id: 1,
    name: "Casual T-shart",
    price: 100,
    category: "Gadgets",
    image:
      "https://media.istockphoto.com/id/1134255601/photo/handsome-hispanic-man-wearing-casual-t-shirt-at-home-smiling-in-love-showing-heart-symbol-and.jpg?s=1024x1024&w=is&k=20&c=R_60n183CpemDx6KoYIRtn2kBXKI2tcQGY3cXVxmsS4=",
    date: "2026-01-12",
  },
  {
    id: 2,
    name: "Casual T-shart",
    price: 200,
    category: "Gadgets",
    image:
      "//images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    date: "2026-01-12",
  },
  {
    id: 3,
    name: "Casual T-shart",
    price: 300,
    category: "Gadgets",
    image:
      "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    date: "2026-01-12",
  },
];

export const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.push({
        id: state.length > 0 ? state[state.length - 1].id : 1,
        ...action.payload,
      });
    },
  },
});

export const { addProduct } = productSlice.actions;

export default productSlice.reducer;
