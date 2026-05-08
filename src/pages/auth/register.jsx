import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/register",
        form
      );

      alert("Register berhasil");

      navigate("/login");

    } catch (error) {

      console.log(error);

    }
  };

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900">

        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

          <div className="w-full bg-white rounded-lg shadow sm:max-w-md dark:bg-gray-800">

            <div className="p-6 space-y-4 sm:p-8">

              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Register
              </h1>

              <form
                onSubmit={handleRegister}
                className="space-y-4"
              >

                {/* NAME */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                    required
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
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
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm px-5 py-2.5"
                >
                  Register
                </button>

                <p className="text-sm text-gray-500">

                  Already have account?

                  <Link
                    to="/login"
                    className="text-indigo-600 ml-1"
                  >
                    Login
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