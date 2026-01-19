/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import { useAppDispatch } from "../../redux/hook";
import { addProduct } from "../../redux/features/products/productSlice";

const AddProduct = () => {
  const { handleSubmit, register } = useForm();
  const dispatch = useAppDispatch();

  const onSubmit = (data: any) => {
    dispatch(addProduct(data));
  };

  return (
    <div className="max-w-md mx-auto  bg-white shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-black">Add New Product</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* name */}
        <div>
          <label className="text-sm font-medium block text-gray-600">
            Product Name:
          </label>
          <input
            {...register("name", { required: true })}
            type="text"
            name="name"
            placeholder="Product 1"
            className="w-full bg-gray-50 text-black mt-1 p-2 rounded-lg border focus:outline focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* category */}
        <div>
          <label className="text-sm font-medium block text-gray-600">
            Category:
          </label>
          <select
            {...register("category", { required: true })}
            id="category"
            name="category"
            className="w-full bg-gray-50 text-black mt-1 p-2 rounded-lg border focus:outline focus:ring-1 focus:ring-indigo-500"
          >
            <option>Choose a category</option>
            <option value="fashion">Fashion</option>
            <option value="gadgets">Gadgets</option>
            <option value="bags">Bags</option>
            <option value="bags">Bags</option>
            <option value="electronics">Electronics</option>
          </select>
        </div>

        {/* product image url */}
        <div>
          <label className="text-sm font-medium block text-gray-600">
            Image Url:
          </label>
          <input
            {...register("image", { required: true })}
            type="text"
            name="image"
            placeholder="http://"
            className="w-full bg-gray-50 text-black mt-1 p-2 rounded-lg border focus:outline focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        {/* price and date */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium block text-gray-600">
              Price:
            </label>
            <input
              {...register("price", { required: true })}
              type="number"
              name="price"
              placeholder="Price"
              className="w-full bg-gray-50 text-black mt-1 p-2 rounded-lg border focus:outline focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium block text-gray-600">
              Upload Date:
            </label>
            <input
              {...register("date", { required: true })}
              id="date"
              type="date"
              name="date"
              className="w-full bg-gray-50 text-black mt-1 p-2 rounded-lg border focus:outline focus:ring-1 focus:ring-indigo-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full bg-indigo-500 text-white"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
