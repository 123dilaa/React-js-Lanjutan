import API from "../_api";

// GET ALL BOOKS
export const getBooks = async () => {

    const { data } =
        await API.get("/books");

    return data;
};

// CREATE BOOK
export const createBooks = async (data) => {

    try {

        const response = await API.post(
            "/books",
            data,
            {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem('accessToken')}`,
                    "Content-Type":
                        "multipart/form-data",
                },
            }
        );

        return response.data;

    } catch (error) {

        console.log(error);

        throw error;
    }
};

// UPDATE BOOK
export const updateBook = async (
    id,
    payload
) => {

    const { data } =
        await API.put(
            `/books/${id}`,
            payload
        );

    return data;
};

// DELETE BOOK
export const deleteBook = async (
    id
) => {

    const { data } =
        await API.delete(`/books/${id}`);

    return data;
};

