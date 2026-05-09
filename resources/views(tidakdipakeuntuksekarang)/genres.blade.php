<!DOCTYPE html>
<html>
<head>
    <title>Genre</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>

<div class="navbar">
    <a href="/genre">Genre</a>
    <a href="/authors">Author</a>
    <a href="/books">Books</a>
</div>

<div class="container">
    <h1>Data Genre</h1>

    <table>
        <tr>
            <th>ID</th>
            <th>Nama</th>
            <th>Deskripsi</th>
        </tr>

        @foreach ($genres as $genre)
        <tr>
            <td>{{ $genre['id'] }}</td>
            <td>{{ $genre['name'] }}</td>
            <td>{{ $genre['description'] }}</td>
        </tr>
        @endforeach
    </table>
</div>

</body>
</html>