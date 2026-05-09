<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Book;

class BookController extends Controller
{
    // GET ALL BOOKS
    public function index()
    {
        return response()->json(
            Book::with(['author', 'genre'])->get()
        );
    }

    // GET DETAIL BOOK
    public function show($id)
    {
        return response()->json(
            Book::with(['author', 'genre'])->findOrFail($id)
        );
    }

    // CREATE BOOK
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'description' => 'required',
            'price' => 'required',
            'stock' => 'required',
            'genre_id' => 'required',
            'author_id' => 'required',
            'cover_photo' => 'nullable|image'
        ]);

        $photoName = null;

        if ($request->hasFile('cover_photo')) {

            $photoName = time() . '.' .
                $request->cover_photo->extension();

            $request->cover_photo->storeAs(
                'books',
                $photoName,
                'public'
            );
        }

        $book = Book::create([
            'title' => $request->title,
            'description' => $request->description,
            'price' => $request->price,
            'stock' => $request->stock,
            'cover_photo' => $photoName,
            'genre_id' => $request->genre_id,
            'author_id' => $request->author_id
        ]);

        return response()->json([
            'message' => 'Book berhasil dibuat',
            'data' => $book
        ]);
    }

    // UPDATE BOOK
    public function update(Request $request, $id)
    {
        $book = Book::findOrFail($id);

        $book->update($request->all());

        return response()->json([
            'message' => 'Book berhasil diupdate',
            'data' => $book
        ]);
    }

    // DELETE BOOK
    public function destroy($id)
    {
        $book = Book::findOrFail($id);

        $book->delete();

        return response()->json([
            'message' => 'Book berhasil dihapus'
        ]);
    }
}
