import { useState } from "react";
import { createAuthor } from "../../../_services/author";
import { useNavigate } from "react-router-dom";

export default function AuthorCreate() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    bio: "",
    photo: null,
  });

  const handleChange = (e) => {

    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("bio", form.bio);
      formData.append("photo", form.photo);

      await createAuthor(formData);

      alert("Author berhasil ditambahkan");

      navigate("/admin/authors");

    } catch (error) {

      console.log(error);

      alert("Gagal menambahkan author");

    }
  };

  return (
    <section className="bg-gray-50 min-h-screen p-5">

      <div className="max-w-2xl mx-auto bg-white shadow-md rounded-xl p-6">

        <h1 className="text-2xl font-bold mb-6 text-indigo-600">
          Create Author
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* NAME */}
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-700">
              Author Name
            </label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Author Name"
              className="w-full border rounded-lg p-3"
              required
            />

          </div>

          {/* PHOTO */}
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-700">
              Author Photo
            </label>

            <input
              type="file"
              name="photo"
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
              accept="image/*"
              required
            />

          </div>

          {/* BIO */}
          <div>

            <label className="block mb-2 text-sm font-medium text-gray-700">
              Biography
            </label>

            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows="5"
              placeholder="Author biography..."
              className="w-full border rounded-lg p-3"
              required
            />

          </div>

          {/* BUTTON */}
          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
            >
              Create Author
            </button>

            <button
              type="reset"
              onClick={() =>
                setForm({
                  name: "",
                  bio: "",
                  photo: null,
                })
              }
              className="border px-5 py-2 rounded-lg"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </section>
  );
}