import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/api/login",
        form
      );

      // simpan user login
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // cek role
      if (response.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/customer/books");
      }

    } catch (error) {

      alert(error.response.data.message);

    }
  };

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900">
        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

          <div className="w-full bg-white rounded-lg shadow md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800">

            <div className="p-6 space-y-4 sm:p-8">

              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Sign in
              </h1>

              <form
                onSubmit={handleLogin}
                className="space-y-4"
              >

                {/* EMAIL */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="email"
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                    required
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    placeholder="password"
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm px-5 py-2.5"
                >
                  Login
                </button>

                <p className="text-sm text-gray-500">
                  Don't have account?

                  <Link
                    to="/register"
                    className="text-indigo-600 ml-1"
                  >
                    Register
                  </Link>

                </p>

              </form>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}