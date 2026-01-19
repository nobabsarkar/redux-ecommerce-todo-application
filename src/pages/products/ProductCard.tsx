/* eslint-disable @typescript-eslint/no-explicit-any */

import { addToCart } from "../../redux/features/carts/cartSlice";
import { useAppDispatch } from "../../redux/hook";

const ProductCard = ({ product }: any) => {
  //   const { id, name, price, image, category, date } = product || {};
  const { name, price, image } = product || {};
  const dispatch = useAppDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="card bg-white shadow-sm">
      <figure>
        <img src={image} alt="Shoes" className="w-full h-48 object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-gray-700">{name}</h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div className="card-actions items-center justify-end">
          <p className="text-xl font-semibold">${price}</p>
          <button
            onClick={handleAddToCart}
            className="btn btn-primary bg-indigo-500 text-white"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
