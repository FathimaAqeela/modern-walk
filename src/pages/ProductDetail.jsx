import React, { useEffect, useState, useContext } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/api'
import { GlobalContext } from '../context/GlobalState'
import "../style/style.css";      

export default function ProductDetail(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { addToCart, user } = useContext(GlobalContext)

  useEffect(()=>{
    let mounted = true
    api.get('/products/'+id).then(res=>{
      if(!mounted) return
      setProduct(res.data)
    }).catch(console.error)
    return ()=> mounted = false
  },[id])

  if(!product) return <p>Loading...</p>

  const handleAdd = () => {
    const r = addToCart(product)
    if(!r.ok) alert('Please login to add to cart')
    else alert('Added to cart')
  }

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} />
     <div className="detail-info">
  <h2>{product.title}</h2>
  <p className="price">₹{product.price}</p>
  <p>{product.description}</p>
  <p><strong>Category:</strong> {product.category}</p>

  <div className="button-group">
    <button onClick={handleAdd}>Add to Cart</button>
    <button>Buy Now</button>
  </div>
</div>

    </div>
  )
}
