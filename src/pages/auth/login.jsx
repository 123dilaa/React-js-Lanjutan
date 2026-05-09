// import axios from "axios";
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";

// export default function Login() {

//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     email: "",
//     password: ""
//   });

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {

//     e.preventDefault();
  
//     try {
  
//       const response = await login(form);
  
//       // SAVE TOKEN
//       localStorage.setItem(
//         "token",
//         response.token
//       );
  
//       // SAVE USER
//       localStorage.setItem(
//         "user",
//         JSON.stringify(response.user)
//       );
  
//       // REDIRECT
//       if (response.user.role === "admin") {
  
//         navigate("/admin");
  
//       } else {
  
//         navigate("/customer");
  
//       }
  
//     } catch (error) {
  
//       alert("Login gagal");
//     }
//   };

//   return (
//     <>
//       <section className="bg-gray-50 dark:bg-gray-900">
//         <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

//           <div className="w-full bg-white rounded-lg shadow md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800">

//             <div className="p-6 space-y-4 sm:p-8">

//               <h1 className="text-xl font-bold text-gray-900 dark:text-white">
//                 Sign in
//               </h1>

//               <form
//                 onSubmit={handleLogin}
//                 className="space-y-4"
//               >

//                 {/* EMAIL */}
//                 <div>
//                   <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Email
//                   </label>

//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="email"
//                     onChange={handleChange}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
//                     required
//                   />
//                 </div>

//                 {/* PASSWORD */}
//                 <div>
//                   <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
//                     Password
//                   </label>

//                   <input
//                     type="password"
//                     name="password"
//                     placeholder="password"
//                     onChange={handleChange}
//                     className="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg block w-full p-2.5"
//                     required
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg text-sm px-5 py-2.5"
//                 >
//                   Login
//                 </button>

//                 <p className="text-sm text-gray-500">
//                   Don't have account?

//                   <Link
//                     to="/register"
//                     className="text-indigo-600 ml-1"
//                   >
//                     Register
//                   </Link>

//                 </p>

//               </form>

//             </div>

//           </div>

//         </div>
//       </section>
//     </>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../_api";

export default function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // HANDLE INPUT
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  // HANDLE LOGIN
  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post(
        "/login",
        form
      );

      console.log(response.data);

      // SIMPAN TOKEN
      localStorage.setItem(
        "token",
        response.data.token
      );

      // SIMPAN USER
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // CEK ROLE
      if (response.data.user.role === "admin") {

        navigate("/admin");

      } else {

        navigate("/customer");

      }

    } catch (error) {

      console.log(error);

      alert("Login gagal");

    }

  };

  return (
    <>
      <section className="bg-gray-50 dark:bg-gray-900">

        <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

          <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">

            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">

              <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                Sign in to your account
              </h1>

              <form
                className="space-y-4 md:space-y-6"
                onSubmit={handleLogin}
              >

                {/* EMAIL */}
                <div>

                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Your email
                  </label>

                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={form.email}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5"
                    placeholder="name@company.com"
                    required
                  />

                </div>

                {/* PASSWORD */}
                <div>

                  <label
                    htmlFor="password"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    id="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-600 focus:border-indigo-600 block w-full p-2.5"
                    required
                  />

                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="w-full text-white bg-indigo-600 hover:bg-indigo-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                >
                  Login
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}