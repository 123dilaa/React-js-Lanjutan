import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getAuthors,
  deleteAuthor,
} from "../../../_services/author";

export default function AdminAuthors() {

  const [authors, setAuthors] = useState([]);

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const data = await getAuthors();

      console.log(data);

      setAuthors(data);

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Yakin mau hapus?"
    );

    if (!confirmDelete) return;

    try {

      await deleteAuthor(id);

      setAuthors(
        authors.filter((a) => a.id !== id)
      );

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <section className="bg-gray-50 p-5 min-h-screen">

      <div className="bg-white shadow-md rounded-xl overflow-hidden">

        {/* HEADER */}
        <div className="flex items-center justify-between p-5 border-b">

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Authors
            </h1>

            <p className="text-sm text-gray-500">
              List of all authors
            </p>
          </div>

          <Link
            to="/admin/authors/create"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg"
          >
            + Add Author
          </Link>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            {/* HEAD */}
            <thead className="bg-gray-100 text-gray-700 uppercase text-xs">

              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Photo</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Bio</th>
                <th className="px-4 py-3 text-right">
                  Actions
                </th>
              </tr>

            </thead>

            {/* BODY */}
            <tbody>

              {authors.length > 0 ? (

                authors.map((a) => (

                  <tr
                    key={a.id}
                    className="border-b hover:bg-gray-50"
                  >

                    {/* ID */}
                    <td className="px-4 py-3">
                      {a.id}
                    </td>

                    {/* PHOTO */}
                    <td className="px-4 py-3">

                      <img
                        src={`http://127.0.0.1:8000/storage/authors/${a.photo}`}
                        alt={a.name}
                        className="w-16 h-16 object-cover rounded-full border"
                      />

                    </td>

                    {/* NAME */}
                    <td className="px-4 py-3 font-semibold text-gray-800">
                      {a.name}
                    </td>

                    {/* BIO */}
                    <td className="px-4 py-3 text-gray-600 max-w-lg whitespace-normal">
                      {a.bio}
                    </td>

                    {/* ACTION */}
                    <td className="px-4 py-3">

                      <div className="flex justify-end gap-2">

                        <Link
                          to={`/admin/authors/edit/${a.id}`}
                          className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() =>
                            handleDelete(a.id)
                          }
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center py-8 text-gray-500"
                  >
                    Data kosong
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