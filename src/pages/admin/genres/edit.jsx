import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getGenres, updateGenre } from "../../../_services/genre";

export default function GenreEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
  });

  // ambil data lama
  useEffect(() => {
    const fetchData = async () => {
      const data = await getGenres();
      const genre = data.find((g) => g.id == id);

      if (genre) {
        setForm({
          name: genre.name,
          description: genre.description || "",
        });
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateGenre(id, form);
    navigate("/admin/genres");
  };

  return (
    <section className="max-w-xl mx-auto mt-10 bg-slate-900 border border-slate-700 rounded-xl p-6 text-white shadow-lg">
      
      <h1 className="text-2xl font-bold mb-6 text-indigo-400">
        Edit Genre
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* NAME */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">
            Genre Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Masukkan nama genre"
            required
          />
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">
            Description
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none"
            rows="4"
            placeholder="Opsional"
          />
        </div>

        {/* BUTTON */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/genres")}
            className="px-4 py-2 rounded-lg border border-gray-500 hover:bg-gray-700"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700"
          >
            Update
          </button>
        </div>
      </form>
    </section>
  );
}