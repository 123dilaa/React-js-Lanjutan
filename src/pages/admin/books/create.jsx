import { useState, useEffect } from "react";
import { getGenres } from "../../../_services/genre";
import { getAuthors } from "../../../_services/author";
import { createBooks } from "../../../_services/book";

export default function BookCreate() {
  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  const [form, setForm] = useState({
    title: "",
    price: "",
    author_id: "",
    genre_id: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const [genresData, authorsData] = await Promise.all([
        getGenres(),
        getAuthors(),
      ]);

      setGenres(genresData);
      setAuthors(authorsData);
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createBooks(form);
      alert("Book berhasil ditambahkan!");

      setForm({
        title: "",
        price: "",
        author_id: "",
        genre_id: "",
      });
    } catch (error) {
      console.log(error);
      alert("Gagal menambahkan buku");
    }
  };

  return (
    <section className="bg-white dark:bg-gray-100">
      <div className="max-w-2xl px-4 py-8 mx-auto lg:py-16">
        <h2 className="text-xl font-bold mb-4 text-indigo-600">
          Create New Book
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 mb-4 sm:grid-cols-2 sm:gap-6 sm:mb-5">

            {/* TITLE */}
            <div className="sm:col-span-2">
              <label htmlFor="title" className="block mb-2 text-sm font-medium">
                Book Title
              </label>
              <input
                type="text"
                name="title"
                id="title"
                value={form.title}
                onChange={handleChange}
                className="bg-gray-50 border rounded-lg w-full p-2.5"
                placeholder="Book Title"
                required
              />
            </div>

            {/* PRICE */}
            <div>
              <label htmlFor="price" className="block mb-2 text-sm font-medium">
                Price
              </label>
              <input
                type="number"
                name="price"
                id="price"
                value={form.price}
                onChange={handleChange}
                className="bg-gray-50 border rounded-lg w-full p-2.5"
                placeholder="150000"
                required
              />
            </div>

            {/* AUTHOR */}
            <div>
              <label htmlFor="author_id" className="block mb-2 text-sm font-medium">
                Author
              </label>
              <select
                name="author_id"
                id="author_id"
                value={form.author_id}
                onChange={handleChange}
                className="bg-gray-50 border rounded-lg w-full p-2.5"
                required
              >
                <option value="">Select Author</option>
                {authors.map((author) => (
                  <option key={author.id} value={author.id}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>

            {/* GENRE */}
            <div>
              <label htmlFor="genre_id" className="block mb-2 text-sm font-medium">
                Genre
              </label>
              <select
                name="genre_id"
                id="genre_id"
                value={form.genre_id}
                onChange={handleChange}
                className="bg-gray-50 border rounded-lg w-full p-2.5"
                required
              >
                <option value="">Select Genre</option>
                {genres.map((genre) => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div className="flex items-center space-x-4">
            <button
              type="submit"
              className="text-white bg-indigo-700 px-5 py-2.5 rounded-lg"
            >
              Create Book
            </button>

            <button
              type="reset"
              onClick={() =>
                setForm({
                  title: "",
                  price: "",
                  author_id: "",
                  genre_id: "",
                })
              }
              className="border px-5 py-2.5 rounded-lg"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}