import React, { useEffect, useState } from "react";
import { getProductById } from "../services/productService";
import { useParams, Link } from "react-router";
import { Spin, Flex } from "antd";

function ProductDetailsPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    try {
      setLoading(true);
      async function loadProductDetails() {
        const product = await getProductById(id);
        setProduct(product);
      }

      loadProductDetails();
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <Flex justify="center" style={{ height: "100vh" }}>
        <Spin size="large" />
      </Flex>
    );
  }

  return (
    <div>
      {product && (
        <div>
          <p>Title: {product.title}</p>
          <p>Description: {product.description}</p>
          <p>Category: {product.category}</p>
          <p>Price: {product.price}</p>
          <p>Quantity: {product.quantity}</p>

          <Link to={`/products/${product._id}/edit`}>Edit</Link>
        </div>
      )}
    </div>
  );
}

export default ProductDetailsPage;
