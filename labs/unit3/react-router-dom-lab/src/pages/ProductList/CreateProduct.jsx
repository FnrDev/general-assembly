import { useState } from 'react'
import { useNavigate } from 'react-router'
import { creatProduct } from '../../../services/productService'

function CreateProduct() {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: 0,
        quantity: 0
    })
    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault()
        const createdProduct = await creatProduct(formData)
        navigate(`/products/${createdProduct._id}`)
    }

    function handleChange(event) {
        setFormData({ ...formData, [event.target.name]: event.target.value })
    }

  return (
    <div>
        <h1>Create Product</h1>

        <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input onChange={handleChange} type="text" name='title' />

            <label htmlFor="description">Description</label>
            <input onChange={handleChange} type="text" name='description' />

            <label htmlFor="category">Category</label>
            <input onChange={handleChange} type="text" name='category' />

            <label htmlFor="price">Price</label>
            <input onChange={handleChange} type="number" name='price' />

            <label htmlFor="quantity">Quantity</label>
            <input onChange={handleChange} type="number" name='quantity' />
            
            <button>Submit</button>
        </form>
    </div>
  )
}

export default CreateProduct