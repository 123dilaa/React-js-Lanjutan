<!DOCTYPE html>
<html>
<head>

    <title>Data Buku</title>
</head>
<link rel="stylesheet" href="/style.css">
<body>
        <div class="navbar">
        <a href="/genre">Genre</a>
        <a href="/authors">Author</a>
        <a href="/books">Books</a>
        </div>
    <h1>Daftar Buku</h1>

    <table border="1" cellpadding="10">
        <tr>
            <th>No</th>
            <th>Judul</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Harga</th>
        </tr>

        @foreach ($books as $index => $book)
        <tr>
            <td>{{ $index + 1 }}</td>
            <td>{{ $book->title }}</td>
            <td>{{ $book->author->name }}</td>
            <td>{{ $book->genre }}</td>
            <td>{{ $book->price }}</td>
        </tr>
        @endforeach
    </table>

    

</body>
</html>