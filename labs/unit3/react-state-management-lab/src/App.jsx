// src/App.jsx

import { useState } from "react";

function App() {
  const allItems = [
    {
      id: 1,
      name: "Black T shirt",
      price: 5,
    },
    {
      id: 2,
      name: "Hanger Set",
      price: 8,
    },
    {
      id: 3,
      name: "Thoub",
      price: 12,
    },
    {
      id: 4,
      name: "Computer Bag",
      price: 20,
    },
    {
      id: 5,
      name: "Couch",
      price: 50,
    },
    {
      id: 6,
      name: "Gaming Chair",
      price: 70,
    },
  ];

  const [items, setItems] = useState(allItems)
  const [shoppingCart, setShoppingCart] = useState([])
  const [availableBalance, setAvailableBalance] = useState(100)
  const [warningMessage, setWarningMessage] = useState()

  function handleAddToCart(item) {
    if (item.price > availableBalance) {
      setWarningMessage("Insufficient funds. Your balance is too low to purchase this item.")
      // BONUS: have the message be reset to null after a 4 second delay.
      setTimeout(() => {
        setWarningMessage(null)
      }, 4000);
      return
    }
    const filterdItems = items.filter(x => x.id !== item.id)
    setItems(filterdItems)
    setShoppingCart([...shoppingCart, item])
    setAvailableBalance(availableBalance - item.price)
  }

  function handleRemoveFromShoppingCart(cart) {
    const filterCart = shoppingCart.filter(x => x.id !== cart.id)
    setShoppingCart(filterCart)

    setItems([...items, cart])

    // reset the balance from removed cart
    setAvailableBalance(availableBalance + cart.price)
  }

  return (
    <>
      <h1>Zaid's Closet</h1>

      {warningMessage && (
        <h1 style={{color: "red"}}>{warningMessage}</h1>
      )}

      <h2>Your Balance: {availableBalance}</h2>

      <h2>Available Items</h2>
      {items.map(item => (
        <div>
          <p>Name: {item.name}</p>
          <button onClick={() => handleAddToCart(item)}>Add to cart</button>
        </div>
      ))}

      <h2>Shopping Cart</h2>
      {shoppingCart.map(cart => (
        <div>
          <p>Item: {cart.name}</p>
          <button onClick={() => handleRemoveFromShoppingCart(cart)}>Remove from cart</button>
        </div>
      ))}
    </>
  )
}

export default App;
