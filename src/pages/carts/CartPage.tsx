/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppSelector } from "../../redux/hook";
import BllingPage from "./BllingPage";
import CartItem from "./CartItem";

const CartPage = () => {
  const carts = useAppSelector((state) => state.carts);
  return (
    <div className="py-12 max-w-7xl container mx-auto px-4">
      <div className="container mx-auto ">
        <h2>Shopping Cart</h2>
        <div className="flex flex-col md:flex-row justify-between md:gap-8 gap-4">
          <div className="space-y-6 md:w-2/3">
            {carts.length ? (
              carts.map((p: any) => (
                <CartItem product={p} key={p.id}></CartItem>
              ))
            ) : (
              <p>No Product In Your Cart</p>
            )}
          </div>
          <div className="md:w-1/3">
            <BllingPage />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
