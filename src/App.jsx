import Header from "./Header"
import Product from "./Product"
import { useDispatch } from "react-redux"
import { clearItem } from "./redux/slice";
import { BrowserRouter, Route, Routes } from "react-router";
import {Carts} from "./Carts";

function App() {

  const dispatch = useDispatch();
  // console.log(dispatch);
  
  return (
    <>
        <BrowserRouter>
        <Header/>
        <h1>React Redux toolkit tutorials</h1>
        <div className="product-card">
          Clear Cart 
            <button className='add-btn' onClick={()=>dispatch(clearItem())}>Clear Cart</button>

        </div>
        <Routes>
        <Route path="/cart" element={<Carts/>}/>
        <Route path="/" element={<Product/>}/>
        </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
