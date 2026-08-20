import { useEffect } from "react"
import { useState } from "react"
import { useParams } from "react-router"
import { getProduct } from "../../../services/productService"
import { Link } from 'react-router'
import { useNavigate } from 'react-router'


function ProductDetails() {
  const [product, setProduct] = useState(null)
  const { productId } = useParams()
  const navigate = useNavigate()

  async function getProductDetails() {
    try {
      const product = await getProduct(productId)
      setProduct(product)
    } catch (error) {
      console.log(error)
    }
  }

  async function deleteProduct() {
    await deleteProduct(productId)
    navigate('/products')
  }

  useEffect(() => {
    getProductDetails()
  })

  return (
    <div>
      <h1>Product Details</h1>
      {product ? (
        <div key={product._id}>
          <p>Title: {product.title}</p>
          <p>Description: {product.description}</p>
          <p>Category: {product.category}</p>
          <p>Price: {product.price}</p>
          <p>Quantity: {product.quantity}</p>

          <Link to={'/products'}>Go back to products</Link>

          <button onClick={() => deleteProduct()}>Delete Products</button>
        </div>
      ) : <p>Loading ...</p>}
    </div>
  )
}

export default ProductDetails