import { useDispatch, useSelector } from 'react-redux';
import './Product.css'
import { addItem, clearItem, removeItem } from './redux/slice';
import { useEffect } from 'react';
import { productData } from './redux/productSlice';


const Product = () => {
  const dispatch = useDispatch();
  useEffect(()=>{
      dispatch(productData());
  },[]);

  const productSelector = useSelector((state)=>state.products.items);
  const cartSelector = useSelector((state)=>state.cart.items);
  return (
    <>
      <div className='grid'>

        {
            productSelector.length > 0 && productSelector.map((item,id)=>(
              <div className='product-card' key={id}>
                <img src={item.thumbnail}/>
                <div className='content'>
                  <div className='title'>{item.title}</div>
                  <div className='brand'>{item.brand}</div>
                  <div className='price'>{item.price}</div>
                  <div className='rating'>{item.rating}</div>
                  {
                    cartSelector.find(cartItem=>cartItem.id === item.id )? <button onClick={()=>dispatch(removeItem(item))} className='add-btn btn-disabled'>Remove From Cart</button>:<button className='add-btn' onClick={()=>dispatch(addItem(item))}>Add To Cart</button>
                  }
                  
                </div>
              </div>
            ))
        }
      </div>

      {/* <aside className="cart-section">
        <h2>Your Cart</h2>

        <div className="cart-item">
          <img src="https://via.placeholder.com/60" alt="Headphones" />
          <div className="item-info">
            <p>Wireless Headphones</p>
            <span>$49.99 x 1</span>
          </div>
        </div>

        <div className="cart-item">
          <img src="https://via.placeholder.com/60" alt="Smart Watch" />
          <div className="item-info">
            <p>Smart Watch</p>
            <span>$89.99 x 1</span>
          </div>
        </div>

        <div className="cart-total">
          <strong>Total:</strong> $139.98
        </div>

        <button className="checkout-btn">Checkout</button>
      </aside> */}
    </>
  );
};

export default Product;