function BookList(props) {

  return (
    <>
        <h1>Book List</h1>
        {props.books.map(book => (
            <div key={book.id}>
                <p>{book.title}</p>
            </div>
        ))}
    </>
  )
}

export default BookList;
