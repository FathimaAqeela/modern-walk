import React, { useContext } from 'react'
import { GlobalContext } from '../context/GlobalState'
import "../style/style.css";      

export default function CartPage(){
  const { cart, removeFromCart } = useContext(GlobalContext)

  if(cart.length===0) return <p>Your cart is empty</p>

  return (
    <div className='cart-page'>
      <h2>Your Cart</h2>
      <div>
        {cart.map(item=>(
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} />
            <div>
              <h4>{item.title}</h4>
              <p>Qty: {item.qty}</p>
              <p>Price: ${item.price}</p>
              <button onClick={()=>removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
