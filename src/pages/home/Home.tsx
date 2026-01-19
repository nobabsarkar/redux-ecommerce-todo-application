import { useAppSelector } from "../../redux/hook";
import AddProduct from "../products/AddProduct";
import ProductCard from "../products/ProductCard";

const Home = () => {
  const products = useAppSelector((state) => state.products);

  return (
    <div className="py-8">
      <div className="grid lg:grid-cols-3 grid-cols-1 gap-8">
        <div className="col-span-2">
          <div className="grid lg:grid-cols-2 gap-8">
            {products.length ? (
              products.map((product, index) => (
                <ProductCard key={index} product={product} />
              ))
            ) : (
              <p>No Product Found</p>
            )}
          </div>
        </div>
        <div>
          <AddProduct />
        </div>
      </div>
    </div>
  );
};

export default Home;
