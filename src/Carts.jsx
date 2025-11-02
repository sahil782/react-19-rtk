import { useDispatch, useSelector } from "react-redux"
import './Product.css'
import { addItem, clearItem, removeItem, cartItemAdd } from "./redux/slice";
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";



export  function Carts(){

    const selectedItems = useSelector((state)=>state.cart.items);
    const dispatch = useDispatch();
    const[cartState, setCartState]  = useState(selectedItems);
    const navigate = useNavigate();

    useEffect(()=>{
        setCartState(selectedItems)
    },[selectedItems])

    const handlePlaceOrder = ()=>{
        localStorage.clear();
        dispatch(clearItem());
        alert("Your order has been Placed");
        navigate("/")

    }

    const handleQuantity = (id,q)=>{
        
        let quantity = parseInt(q)>1 ? parseInt(q): 1;
        const cartTempItems = selectedItems.map((item)=> {
            return item.id == id?{...item,quantity}:item
        })
        console.log(cartTempItems);
        
        setCartState(cartTempItems);
        
        
        // dispatch(clearItem());
        dispatch(cartItemAdd(cartTempItems));
        console.log(cartState);
    }

    return(
        <>
            <div className="cart-container">
                <div className="cart-header">
                    <h2>Your Cart Items</h2>
                    <span>{selectedItems.length} Items</span>
                </div>
            
            {
                cartState.length > 0 ? cartState.map((item,id)=>(
                    <div key={id} className="cart-item">
                        <div className="item-info">
                            <img src={item.thumbnail}/>
                            <div className="item-details">
                                <h4>{item.title}</h4>
                                <p>{item.brand}</p>
                            </div>
                            <div className="item-actions">
                                <div style={{display:"flex"}}>
                                    <input style={{margin:'15px'}} type="number" placeholder="Enter Number" onChange={(event)=>handleQuantity(item.id,event.target.value)} value={item.quantity?item.quantity:1}/>
                                    <div>
                                        <span className="price">{(item.quantity ? item.price*item.quantity: item.price).toFixed(2)}</span>
                                        <button className="add-btn btn-disabled" onClick={()=>dispatch(removeItem(item))}>Remove from Cart</button>
                                    </div>
                                </div>

                            </div>
                        </div>
                        
                    </div>
                )):null
            }
            <div className="cart-footer">
                Total Price: {cartState.reduce((sum,item)=>item.quantity? (item.quantity*item.price+sum): (sum+item.price),0).toFixed(2)}
            </div>
            <button className="add-btn" onClick={()=>handlePlaceOrder()}>Place Order </button>
            </div>
        </>
    )
}