import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../../redux/productSlice";
import { addItem, removeItem } from "../../redux/slice";

const Card = () => {
   const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProduct())
  }, [])

  const products = useSelector((state) => state?.product?.data);
  const carts = useSelector((state) => state?.cart?.items);

  return (
    <>
      <div className="grid grid-cols-5 gap-8">
         {products.map((product) => (
          <div key={product.id} className="card bg-base-100 w-96 shadow-sm">
            <figure>
              <img src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="Shoes" />
            </figure>
            <div className="card-body">
              <h2 className="card-title">Card Title</h2>
              <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
              <div className="card-actions justify-end">
                 <button className="btn btn-primary">Buy Now</button>
                 {
                   carts.find((cart)=>cart.id === product.id) ? 
                     <button onClick={() => dispatch(removeItem(product))} className="btn bg-red-400">Remove in cart</button>
                     :
                     <button onClick={() => dispatch(addItem(product))} className="btn btn-primary">Add to cart</button>
                 }
              </div>
            </div>
          </div>
      ))}
     </div>
    </>
  );
};

export default Card;
