    <div class="navbar">
        <a href="/genre">Genre</a>
        <a href="/authors">Author</a>
        <a href="/books">Books</a>
    </div>

<h2>Data Author</h2>
<table border="1">
<link rel="stylesheet" href="/style.css">
<tr><th>ID</th><th>Nama</th><th>Negara</th></tr>

@foreach($authors as $a)
<tr>
<td>{{ $a['id'] }}</td>
<td>{{ $a['name'] }}</td>
<td>{{ $a['country'] }}</td>
</tr>
@endforeach

</table>

