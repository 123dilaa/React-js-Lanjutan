import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBooks, updateBook } from "../../../_services/book";

export default function BookEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        price: "",
        author_id: "",
        genre_id: "",
    });

    useEffect(() => {
        const fetchData = async () => {
            const data = await getBooks();
            const book = data.find((b) => b.id == id);

            setForm({
                title: book.title,
                price: book.price,
                author_id: book.author_id,
                genre_id: book.genre_id,
            });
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
        await updateBook(id, form);
        navigate("/admin/books");
    };

    return (
        <form onSubmit={handleSubmit} className="p-4">
            <h1 className="text-white font-semibold mb-4">Edit Book</h1>

            <input name="title" value={form.title} onChange={handleChange} className="border p-2 w-full mb-2 text-gray-500" />
            <input name="price" value={form.price} onChange={handleChange} className="border p-2 w-full mb-2 text-gray-500" />
            <input name="author_id" value={form.author_id} onChange={handleChange} className="border p-2 w-full mb-2 text-gray-500" />
            <input name="genre_id" value={form.genre_id} onChange={handleChange} className="border p-2 w-full mb-2 text-gray-500" />

            <button className="bg-indigo-600 text-white px-4 py-2 rounded">
                Update
            </button>
        </form>
    );
}