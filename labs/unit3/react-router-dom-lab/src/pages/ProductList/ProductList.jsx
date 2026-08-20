import { useEffect } from "react"
import { useState } from "react"
import { listProducts } from "../../../services/productService"
import { Link } from 'react-router'

function ProductList() {
  const [products, setProducts] = useState([])

  async function getAllProducts() {
    try {
      const products = await listProducts()
      setProducts(products)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllProducts()
  }, [])

  return (
    <div>
      <h1>Products List</h1>
      {products.length === 0 && <p key={'loading'}>Loading...</p>}
      {products.map(product => (
        <div key={product._id}>
            <p>Title: {product.title}</p>
            <p>Description: {product.description}</p>
            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Quantity: {product.quantity}</p>
            <Link to={`/products/${product._id}`}>Product Details</Link>
            <hr />
        </div>
      ))}
    </div>
  )
}

export default ProductList