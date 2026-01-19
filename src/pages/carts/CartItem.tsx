/* eslint-disable @typescript-eslint/no-explicit-any */

import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../../redux/features/carts/cartSlice";
import { useAppDispatch } from "../../redux/hook";

const CartItem = ({ product }: any) => {
  const { id, image, name, price, category, quantity } = product;
  const dispatch = useAppDispatch();

  const handleIncreaseQuantity = () => {
    dispatch(increaseQuantity(id));
  };

  const handleDreaseQuantity = () => {
    dispatch(decreaseQuantity(id));
  };

  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(id));
  };

  return (
    <div className="rounded-lg">
      <div className="justify-between md-6 rounded-lg bg-white p-6 shadow-md sm:flex sm:justify-start">
        {/* product Image */}
        <img
          src={image}
          alt=""
          className="w-full h-28 rounded-lg sm:w-40 object-cover"
        />
        <div className="sm:ml-4 sm:flex sm:w-full sm:justify-between">
          <div className="mt-5 sm:mt-0">
            <h2 className="text-lg font-bold text-gray-900">{name}</h2>
            <p className="mt-1 text-sm text-gray-700">Price: ${price}</p>
            <p className="mt-1 text-sm text-gray-700">Category: {category}</p>
          </div>

          <div className="mt-4 flex justify-between sm:space-y-6 sm:mt-0 sm:block sm:space-x-6">
            <div>
              {/* Decrease Quantity Button */}
              <span
                onClick={handleDreaseQuantity}
                className="cursor-pointer rounded-lg bg-gray-100 py-1 px-3.5 duration-100 hover:bg-blue-500 hover:text-white"
              >
                -
              </span>

              {/* Quantity Display */}
              <input
                className="h-8 w-8 border border-gray-100 rounded-lg bg-white text-center text-xs outline-none"
                type=""
                value={quantity}
                readOnly
              />
              <span
                onClick={handleIncreaseQuantity}
                className="cursor-pointer rounded-lg bg-gray-100 py-1 px-3.5 duration-100 hover:bg-blue-500 hover:text-white"
              >
                +
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <p className="text-sm">{(price * quantity).toFixed(2)}</p>
              <button
                onClick={handleRemoveFromCart}
                className="lws-removeFromCart cursor-pointer text-red-500"
              >
                x
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
