import axios from "axios";
import { useEffect, useState } from "react";

export default function CustomerGenres() {

  const [genres, setGenres] = useState([]);

  const getGenres = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/genres"
      );

      setGenres(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    getGenres();

  }, []);

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Genres
      </h1>

      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-indigo-600 text-white">

            <tr>
              <th className="p-4">No</th>
              <th className="p-4">Name</th>
              <th className="p-4">Description</th>
            </tr>

          </thead>

          <tbody>

            {genres.map((genre, index) => (

              <tr
                key={genre.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="p-4">
                  {index + 1}
                </td>

                <td className="p-4 font-semibold">
                  {genre.name}
                </td>

                <td className="p-4">
                  {genre.description}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}