// src/App.jsx

import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import Homepage from "./pages/Homepage"
import AllProductsPage from "./pages/AllProductPage"
import CreateProductPage from "./pages/CreateProductPage"
import ProductDetailsPage from "./pages/ProductDetailsPage"
import UpdateProductPage from "./pages/UpdateProductPage"

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/products" element={<AllProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/products/create" element={<CreateProductPage />} />
        <Route path="/products/:id/edit" element={<UpdateProductPage />} />
      </Routes>
    </>
  )
};

export default App;