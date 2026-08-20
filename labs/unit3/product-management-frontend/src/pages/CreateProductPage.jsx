import React, { useState } from "react";
import { createProduct } from "../services/productService";
import { useNavigate } from 'react-router'

function CreateProductPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: 0,
    quantity: 0,
  });
  const navigate = useNavigate()

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const created = await createProduct(formData)
    navigate(`/products/${created._id}`)
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input onChange={handleChange} type="text" name="title" />

        <label htmlFor="description">Description</label>
        <input onChange={handleChange} type="text" name="description" />

        <label htmlFor="category">Category</label>
        <input onChange={handleChange} type="text" name="category" />

        <label htmlFor="price">Price</label>
        <input onChange={handleChange} type="number" name="price" />

        <label htmlFor="quantity">Quantity</label>
        <input onChange={handleChange} type="number" name="quantity" />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default CreateProductPage;
