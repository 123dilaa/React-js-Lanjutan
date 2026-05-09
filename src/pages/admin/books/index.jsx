import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getBooks,
  deleteBook
} from "../../../_services/book";

export default function AdminBooks() {

  const [books, setBooks] = useState([]);
  const [openDropdownId, setOpenDropdownId] = useState(null);

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const booksData = await getBooks();

      console.log("API RESULT:", booksData);

      setBooks(booksData);

    } catch (error) {

      console.log(error);

    }
  };

  const toggleDropdown = (id) => {

    setOpenDropdownId(
      openDropdownId === id ? null : id
    );
  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Yakin mau hapus?"
    );

    if (!confirmDelete) return;

    try {

      await deleteBook(id);

      setBooks(
        books.filter((book) => book.id !== id)
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5 min-h-screen">

      <div className="bg-white dark:bg-gray-800 shadow-md sm:rounded-lg overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b">

          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Books
            </h2>

            <p className="text-sm text-gray-500">
              List of all books
            </p>
          </div>

          <Link
            to="/admin/books/create"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
          >
            + Add Book
          </Link>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left text-gray-500">

            <thead className="bg-gray-100 text-xs uppercase text-gray-700">

              <tr>
                <th className="px-4 py-3">Cover</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Author</th>
                <th className="px-4 py-3">Genre</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 text-right">
                  Action
                </th>
              </tr>

            </thead>

            <tbody>

              {books.length > 0 ? (

                books.map((book) => (

                  <tr
                    key={book.id}
                    className="border-b hover:bg-gray-50 dark:hover:bg-gray-700"
                  >

                    {/* COVER */}
                    <td className="px-4 py-3">

                      <img
                        src={`http://127.0.0.1:8000/storage/books/${book.cover_photo}`}
                        alt={book.title}
                        className="w-16 h-20 object-cover rounded"
                      />

                    </td>

                    {/* TITLE */}
                    <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">
                      {book.title}
                    </td>

                    {/* PRICE */}
                    <td className="px-4 py-3">
                      Rp{" "}
                      {Number(book.price).toLocaleString(
                        "id-ID"
                      )}
                    </td>

                    {/* STOCK */}
                    <td className="px-4 py-3">
                      {book.stock}
                    </td>

                    {/* AUTHOR */}
                    <td className="px-4 py-3">
                    {book.author?.name || book.author_id}
                    </td>

                    {/* GENRE */}
                    <td className="px-4 py-3">
                    {book.genre?.name || book.genre_id}
                    </td>

                    {/* DESCRIPTION */}
                    <td className="px-4 py-3 w-96">
                    <p className="text-sm text-gray-600 leading-relaxed whitespace-normal">
                        {book.description}
                    </p>
                    </td>

                    {/* ACTION */}
                    <td className="px-4 py-3 relative text-right">

                      <button
                        onClick={() => toggleDropdown(book.id)}
                        className="text-gray-500 hover:text-black text-xl"
                      >
                        ⋮
                      </button>

                      {openDropdownId === book.id && (

                        <div className="absolute right-4 mt-2 w-32 bg-white shadow-lg rounded-lg border z-10">

                          <Link
                            to={`/admin/books/edit/${book.id}`}
                            className="block px-4 py-2 hover:bg-gray-100"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() =>
                              handleDelete(book.id)
                            }
                            className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-red-500"
                          >
                            Delete
                          </button>

                        </div>

                      )}

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="9"
                    className="text-center py-8 text-gray-500"
                  >
                    Data Tidak Ditemukan
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </section>
  );
}