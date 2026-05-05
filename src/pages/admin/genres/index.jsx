import { useEffect, useState } from "react";
import { getGenres } from "../../../_services/genre";
import { Link } from "react-router-dom";
import { deleteGenre } from "../../../_services/genre";

export default function AdminGenres() {
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getGenres();
                setGenres(data);
            } catch (error) {
                console.error("Failed to fetch genres:", error);
            }
        };

        fetchData();
    }, []);

// delete
const handleDelete = async (id) => {
    if (!confirm("Yakin mau hapus?")) return;

    await deleteGenre (id);

    // refresh data
    setGenres(genres.filter((b) => b.id !== id));
};

    return (
        <section className="p-6 text-white">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold">Genres</h1>

                <Link
                    to="/admin/genres/create"
                    className="bg-indigo-600 hover:bg-indigo-700 transition px-4 py-2 rounded-lg shadow"
                >
                    + Add Genre
                </Link>
            </div>

            {/* Table Container */}
            <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                    {/* Table Head */}
                    <thead className="bg-slate-800 text-gray-300">
                        <tr>
                            <th className="text-left px-4 py-3">ID</th>
                            <th className="text-left px-4 py-3">Name</th>
                            <th className="text-left px-4 py-3">Description</th>
                            <th className="text-left px-4 py-3">Actions</th>
                        </tr>
                    </thead>

                    {/* Table Body */}
                    
                    <tbody>
                        {genres.length > 0 ? (
                            genres.map((g) => (
                        <tr
                        key={g.id}
                        className="border-t border-slate-700 hover:bg-slate-800 transition"
                        >
                        <td className="px-4 py-3">{g.id}</td>
                        <td className="px-4 py-3">{g.name}</td>
                        <td className="px-4 py-3">
                            {g.description || "-"}
                        </td>

                        {/* ACTION BUTTON */}
                        <td className="px-4 py-3 flex gap-2">
                            <Link
                                to={`/admin/genres/edit/${g.id}`}
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                            >
                                Edit
                            </Link>

                            <button
                                onClick={() => handleDelete(g.id)}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))
            ) : (
                <tr>
                    <td colSpan="4" className="text-center py-6 text-gray-400">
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