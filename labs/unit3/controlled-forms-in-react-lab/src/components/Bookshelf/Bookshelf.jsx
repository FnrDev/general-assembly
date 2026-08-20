import { useState } from "react";
import '../../App.css'

function BookShelf() {
  const [formData, setFormData] = useState({
    title: "",
    author: ""
  })
  const [books, setBooks] = useState([
    { title: "Fourth Wing", author: "Rebecca Yarros" },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
  ]);

  function handleInputChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setBooks([ ...books, formData ])
  }

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        {/* Form will go here */}
        <form onSubmit={handleSubmit}>
          <label htmlFor="title">Title</label>
          <input onChange={handleInputChange} type="text" name="title" />

          <label htmlFor="author">Author</label>
          <input onChange={handleInputChange} type="text" name="author" />
          <button>Add book</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        {books.map(book => (
          <div>
            <p>Title: {book.title}</p>
            <p>Author: {book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookShelf