import axios from "axios";
import { useEffect, useState } from "react";

export default function CustomerBooks() {

  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  // GET BOOKS
  const getBooks = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/books"
      );

      console.log("BOOKS:", response.data);

      setBooks(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  // GET GENRES
  const getGenres = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/genres"
      );

      setGenres(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  // GET AUTHORS
  const getAuthors = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/authors"
      );

      setAuthors(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    getBooks();
    getGenres();
    getAuthors();

  }, []);

  // FIND GENRE
  const findGenre = (genre_id) => {

    const genre = genres.find(
      (item) => item.id === genre_id
    );

    return genre ? genre.name : "-";
  };

  // FIND AUTHOR
  const findAuthor = (author_id) => {

    const author = authors.find(
      (item) => item.id === author_id
    );

    return author ? author.name : "-";
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Books
      </h1>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4">No</th>
              <th className="p-4">Cover</th>
              <th className="p-4">Title</th>
              <th className="p-4">Author</th>
              <th className="p-4">Genre</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
            </tr>

          </thead>

          <tbody>

            {books.length > 0 ? (

              books.map((book, index) => (

                <tr
                  key={book.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-4">
                    {index + 1}
                  </td>

                  <td className="p-4">

                    <img
                      src={
                        book.cover_photo
                          ? `http://127.0.0.1:8000/storage/books/${book.cover_photo}`
                          : "https://via.placeholder.com/100"
                      }
                      alt={book.title}
                      className="w-16 h-20 object-cover rounded"
                    />

                  </td>

                  <td className="p-4 font-semibold">
                    {book.title}
                  </td>

                  <td className="p-4">
                    {findAuthor(book.author_id)}
                  </td>

                  <td className="p-4">
                    {findGenre(book.genre_id)}
                  </td>

                  <td className="p-4">
                    Rp {book.price}
                  </td>

                  <td className="p-4">
                    {book.stock}
                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="7"
                  className="text-center p-6"
                >
                  Data kosong
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}