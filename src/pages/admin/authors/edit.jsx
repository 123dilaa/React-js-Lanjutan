import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAuthors, updateAuthor } from "../../../_services/author";

export default function AuthorEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAuthors();
      const author = data.find((a) => a.id == id);

      if (author) {
        setName(author.name);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateAuthor(id, { name });
    navigate("/admin/authors");
  };

  return (
    <section className="max-w-xl mx-auto mt-10 bg-slate-900 border border-slate-700 rounded-xl p-6 text-white shadow-lg">
      
      <h1 className="text-2xl font-bold mb-6 text-indigo-400">
        ✏️ Edit Author
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* NAME */}
        <div>
          <label className="block mb-2 text-sm text-gray-300">
            Author Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2.5 rounded-lg bg-slate-800 border border-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Masukkan nama author"
            required
          />
        </div>

        {/* BUTTON */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/authors")}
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