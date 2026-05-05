import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/public'
import PublicLayout from './layouts/public'
import Books from "./pages/public/books"
import AdminLayout from "./layouts/admin" 
import Login from "./pages/auth/login"
import Dashboard from "./pages/admin"
import AdminBooks from "./pages/admin/books/index"
import BookCreate from './pages/admin/books/create'
import AdminGenres from "./pages/admin/genres";
import GenreCreate from "./pages/admin/genres/create";
import AdminAuthors from "./pages/admin/authors";
import AuthorCreate from "./pages/admin/authors/create";
import BookEdit from "./pages/admin/books/edit";
import GenreEdit from "./pages/admin/genres/edit";
import AuthorEdit from "./pages/admin/authors/edit";


function App() {
    return (
    <BrowserRouter>
        <Routes>

        {/* PUBLIC */}
        <Route element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="books" element={<Books />} />
            </Route>

        {/* AUTH */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Dashboard />} />

        {/* ADMIN */}
        <Route path="admin" element={<AdminLayout />}>

            <Route index element={<Dashboard />} />

          
            <Route path="books">
            <Route index element={<AdminBooks />} />
            <Route path="create" element={<BookCreate />} />
            </Route>

            <Route path="genres" element={<AdminGenres />} />
            <Route path="genres/create" element={<GenreCreate />} />

            <Route path="authors" element={<AdminAuthors />} />
            <Route path="authors/create" element={<AuthorCreate />} />

            <Route path="/admin/books/edit/:id" element={<BookEdit />} />
            <Route path="/admin/genres/edit/:id" element={<GenreEdit />} />
            <Route path="/admin/authors/edit/:id" element={<AuthorEdit />} />

        </Route>

        </Routes>
    </BrowserRouter>
    )
}

export default App