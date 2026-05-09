import { useState, useEffect } from "react";

import { getGenres } from "../../../_services/genre";
import { getAuthors } from "../../../_services/author";
import { createBooks } from "../../../_services/book";

export default function BookCreate() {

  const [genres, setGenres] = useState([]);
  const [authors, setAuthors] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    cover_photo: null,
    author_id: "",
    genre_id: "",
  });

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const [genresData, authorsData] =
        await Promise.all([
          getGenres(),
          getAuthors(),
        ]);

      setGenres(genresData);
      setAuthors(authorsData);

    } catch (error) {

      console.log(error);

    }
  };

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    const handleChange = (e) => {

  if (e.target.name === "cover_photo") {

    setForm({
      ...form,
      cover_photo: e.target.files[0],
    });

  } else {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  }
};

    try {

      const formData = new FormData();

      formData.append("title", form.title);
      formData.append("description", form.description);
      formData.append("price", form.price);
      formData.append("stock", form.stock);
      formData.append("author_id", form.author_id);
      formData.append("genre_id", form.genre_id);

      if (form.cover_photo) {
        formData.append(
          "cover_photo",
          form.cover_photo
        );
      }

      await createBooks(formData);

      alert("Book berhasil ditambahkan!");

      setForm({
        title: "",
        description: "",
        price: "",
        stock: "",
        cover_photo: null,
        author_id: "",
        genre_id: "",
      });

    } catch (error) {

      console.log(error);

      alert("Gagal menambahkan buku");

    }
  };

  return (
    <section className="bg-gray-50 min-h-screen p-6">

      <div className="max-w-3xl mx-auto bg-white shadow rounded-2xl p-8">

        <h2 className="text-2xl font-bold mb-6 text-indigo-600">
          Create New Book
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="grid gap-6">

            {/* TITLE */}
            <div>

              <label className="block mb-2 text-sm font-medium">
                Book Title
              </label>

              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                placeholder="Book title"
                required
              />

            </div>

            {/* DESCRIPTION */}
            <div>

              <label className="block mb-2 text-sm font-medium">
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="5"
                className="w-full border rounded-lg p-3"
                placeholder="Book description"
                required
              />

            </div>

            {/* PRICE & STOCK */}
            <div className="grid grid-cols-2 gap-4">

              <div>

                <label className="block mb-2 text-sm font-medium">
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                  placeholder="100000"
                  required
                />

              </div>

              <div>

                <label className="block mb-2 text-sm font-medium">
                  Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  value={form.stock}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                  placeholder="100"
                  required
                />

              </div>

            </div>

            {/* AUTHOR & GENRE */}
            <div className="grid grid-cols-2 gap-4">

              <div>

                <label className="block mb-2 text-sm font-medium">
                  Author
                </label>

                <select
                  name="author_id"
                  value={form.author_id}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                  required
                >

                  <option value="">
                    Select Author
                  </option>

                  {authors.map((author) => (

                    <option
                      key={author.id}
                      value={author.id}
                    >
                      {author.name}
                    </option>

                  ))}

                </select>

              </div>

              <div>

                <label className="block mb-2 text-sm font-medium">
                  Genre
                </label>

                <select
                  name="genre_id"
                  value={form.genre_id}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3"
                  required
                >

                  <option value="">
                    Select Genre
                  </option>

                  {genres.map((genre) => (

                    <option
                      key={genre.id}
                      value={genre.id}
                    >
                      {genre.name}
                    </option>

                  ))}

                </select>

              </div>

            </div>

            {/* COVER PHOTO */}
            <div>

              <label className="block mb-2 text-sm font-medium">
                Cover Photo
              </label>

              <input
                type="file"
                name="cover_photo"
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
                accept="image/*"
              />

            </div>

          </div>

          {/* BUTTON */}
          <div className="flex gap-4 mt-8">

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
            >
              Create Book
            </button>

            <button
              type="button"
              onClick={() =>
                setForm({
                  title: "",
                  description: "",
                  price: "",
                  stock: "",
                  cover_photo: null,
                  author_id: "",
                  genre_id: "",
                })
              }
              className="border px-6 py-3 rounded-lg"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </section>
  );
}