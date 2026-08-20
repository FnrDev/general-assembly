import { useEffect, useState } from "react";
import { getProductById, updateProduct } from "../services/productService";
import { useNavigate, useParams } from "react-router";

function UpdateProductPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    price: 0,
    quantity: 0,
  });
  const [sending, setSending] = useState(false)
  const { id } = useParams();
  const navigate = useNavigate()

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  useEffect(() => {
    async function loadProduct() {
      const product = await getProductById(id);
      setFormData(product);
    }

    loadProduct();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true)
    const created = await updateProduct(id, formData);
    setSending(false)
    navigate(`/products/${created._id}`);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input onChange={handleChange} type="text" name="title" value={formData.title} />

        <label htmlFor="description">Description</label>
        <input onChange={handleChange} type="text" name="description" value={formData.description} />

        <label htmlFor="category">Category</label>
        <input onChange={handleChange} type="text" name="category" value={formData.category} />

        <label htmlFor="price">Price</label>
        <input onChange={handleChange} type="number" name="price" value={formData.price} />

        <label htmlFor="quantity">Quantity</label>
        <input onChange={handleChange} type="number" name="quantity" value={formData.quantity} />
        <button disabled={sending}>Submit</button>
      </form>
    </div>
  );
}

export default UpdateProductPage;
