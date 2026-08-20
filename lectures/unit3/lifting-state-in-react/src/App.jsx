import { useState } from 'react'
import './App.css'
import Summury from '../components/Summury'
import BookList from '../components/BookList'

function App() {
  const [books, setBooks] = useState([
    {
      id: "1ae23ef1",
      title: "Harry Potter",
      author: "JK Rowling",
    },
    {
      id: "1ae23ef2",
      title: "To Kill a Mokingbird",
      author: "Harper lee",
    },
    {
      id: "1ae23ef3",
      title: "The Lord of the Rings",
      author: "JR Tolkin",
    },
    {
      id: "1ae23ef4",
      title: "The Great Gatsby",
      author: "F Scott Gerald",
    },
    {
      id: "1ae23ef5",
      title: "The Art of War",
      author: "Sun Tzu",
    },
  ]);

  return (
    <>
      <BookList books={books} />
      <Summury books={books} />
    </>
  )
}

export default App
