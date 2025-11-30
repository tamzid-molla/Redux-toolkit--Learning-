
import { addItem, clearItem, removeItem } from "../../redux/slice";


const Banner = () => {
 
  
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold">Hello there</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem quasi. In
            deleniti eaque aut repudiandae et a id nisi.
          </p>
          <button className="btn btn-primary">Get Started</button>
          <button onClick={()=>dispatch(addItem())} className="btn btn-primary ml-4">Increase</button>
          <button onClick={()=>dispatch(removeItem())} className="btn btn-primary ml-4">Decrease</button>
          <button onClick={()=>dispatch(clearItem())} className="btn btn-primary ml-4">Clear</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
