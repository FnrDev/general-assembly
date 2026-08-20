import { Routes, Route } from 'react-router'
import './App.css'
import Homepage from './pages/ProductList/Homepage'
import ProductList from './pages/ProductList/ProductList'
import CreateProduct from './pages/ProductList/CreateProduct'
import ProductDetails from './pages/ProductList/ProductDetails'

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/products' element={<ProductList />} />
        <Route path='/new-product' element={<CreateProduct />} />
        <Route path='/products/:productId' element={<ProductDetails />} />
      </Routes>
    </>
  )
}

export default App
