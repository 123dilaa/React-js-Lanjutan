import axios from "axios";
import { useEffect, useState } from "react";

export default function CustomerAuthors() {

  const [authors, setAuthors] = useState([]);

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

    getAuthors();

  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Authors
      </h1>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4">No</th>
              <th className="p-4">Photo</th>
              <th className="p-4">Name</th>
              <th className="p-4">Bio</th>
            </tr>

          </thead>

          <tbody>

            {authors.map((author, index) => (

              <tr
                key={author.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-4">
                  {index + 1}
                </td>

                <td className="p-4">

                  <img
                    src={`http://127.0.0.1:8000/storage/authors/${author.photo}`}
                    alt={author.name}
                    className="w-16 h-16 object-cover rounded-full"
                  />

                </td>

                <td className="p-4 font-semibold">
                  {author.name}
                </td>

                <td className="p-4">
                  {author.bio}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}