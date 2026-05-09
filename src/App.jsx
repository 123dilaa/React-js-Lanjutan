import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/public";
import PublicLayout from "./layouts/public";

import Books from "./pages/public/books";

import AdminLayout from "./layouts/admin";

import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/admin";

import AdminBooks from "./pages/admin/books";
import BookCreate from "./pages/admin/books/create";
import BookEdit from "./pages/admin/books/edit";

import AdminGenres from "./pages/admin/genres";
import GenreCreate from "./pages/admin/genres/create";
import GenreEdit from "./pages/admin/genres/edit";

import AdminAuthors from "./pages/admin/authors";
import AuthorCreate from "./pages/admin/authors/create";
import AuthorEdit from "./pages/admin/authors/edit";

import CustomerLayout from "./layouts/customer";

import CustomerBooks from "./pages/customer/books";
import CustomerGenres from "./pages/customer/genres";
import CustomerAuthors from "./pages/customer/authors";
import Transactions from "./pages/customer/transactions";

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
        <Route path="register" element={<Register />} />

        
        <Route
            path="admin"
            element={
                <ProtectedRoute role="admin">
                <AdminLayout />
                </ProtectedRoute>
            }
            >
            
            <Route
            path="customer"
            element={
                <ProtectedRoute role="customer">
                <CustomerLayout />
                </ProtectedRoute>
            }
            >

        </Route>
        {/* ADMIN */}

          <Route index element={<Dashboard />} />

          {/* BOOKS */}
          <Route path="books">
            <Route index element={<AdminBooks />} />
            <Route path="create" element={<BookCreate />} />
            <Route path="edit/:id" element={<BookEdit />} />
          </Route>

          {/* GENRES */}
          <Route path="genres">
            <Route index element={<AdminGenres />} />
            <Route path="create" element={<GenreCreate />} />
            <Route path="edit/:id" element={<GenreEdit />} />
          </Route>

          {/* AUTHORS */}
          <Route path="authors">
            <Route index element={<AdminAuthors />} />
            <Route path="create" element={<AuthorCreate />} />
            <Route path="edit/:id" element={<AuthorEdit />} />
          </Route>
        </Route>

        {/* CUSTOMER */}
        <Route
        path="customer"
        element={<CustomerLayout />}
        >

        <Route
            path="books"
            element={<CustomerBooks />}
        />

        <Route
            path="genres"
            element={<CustomerGenres />}
        />

        <Route
            path="authors"
            element={<CustomerAuthors />}
        />

        <Route
            path="transactions"
            element={<Transactions />}
        />

</Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;