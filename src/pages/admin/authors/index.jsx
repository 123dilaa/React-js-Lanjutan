import { useEffect, useState } from "react";
import { getAuthors } from "../../../_services/author";
import { Link } from "react-router-dom";
import { deleteAuthor } from "../../../_services/author";

export default function AdminAuthors() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAuthors();
        setAuthors(data);
      } catch (error) {
        console.error("Failed to fetch authors:", error);
      }
    };

    fetchData();
  }, []);


  // delete
  const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus?")) return;

    await deleteAuthor(id);

    // refresh data
    setAuthors(authors.filter((b) => b.id !== id));
};



  return (
    <section className="p-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Authors</h1>

        <Link
          to="/admin/authors/create"
          className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg"
        >
          + Add Author
        </Link>
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          
          {/* HEAD */}
          <thead className="bg-slate-800 text-gray-300">
            <tr>
              <th className="text-left px-4 py-3">ID</th>
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Actions</th> {/* ✅ WAJIB */}
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {authors.length > 0 ? (
              authors.map((a) => (
                <tr
                  key={a.id}
                  className="border-t border-slate-700 hover:bg-slate-800"
                >
                  <td className="px-4 py-3">{a.id}</td>
                  <td className="px-4 py-3">{a.name}</td>

                  {/* ACTION */}
                  <td className="px-4 py-3 flex gap-2">
                    <Link
                      to={`/admin/authors/edit/${a.id}`}
                      className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded"
                    >
                      Edit
                    </Link>

                    <button
                    onClick={() => handleDelete(a.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center py-6 text-gray-400">
                  Data kosong
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </section>
  );
}