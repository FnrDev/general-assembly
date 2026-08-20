import { useEffect, useState } from 'react'
import { getProducts } from '../services/productService'
import { Link } from 'react-router'
import { Spin, Flex } from "antd";

function AllProductPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true)
      const products = await getProducts()
      setProducts(products)
      setLoading(false)
    }
    loadProducts()
  }, [])

  if (loading) {
    return (
      <Flex justify="center" style={{ height: "100vh" }}>
        <Spin size="large" />
      </Flex>
    );
  }

  return (
    <div>
      <h1>Products List</h1>

      {products.map(product => (
        <div key={product._id}>
          <p>Title: {product.title}</p>
          <p>Description: {product.description}</p>
          <p>Category: {product.category}</p>
          <p>Price: {product.price}</p>
          <p>Quantity: {product.quantity}</p>

          <Link to={`/products/${product._id}`}>Details</Link>
          <hr />
        </div>
      ))}
    </div>
  )
}

export default AllProductPage