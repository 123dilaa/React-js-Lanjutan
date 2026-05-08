import {
    Outlet,
    Link,
    Navigate,
    useLocation
    } from "react-router-dom";
    import {
    Book,
    User,
    Layers,
    Receipt,
    LogOut
    } from "lucide-react";
    export default function CustomerLayout() {
    const user = JSON.parse(
    localStorage.getItem("user")
    );
    const location = useLocation();
    if (!user) {
    return <Navigate to="/login" />;
    }
    const menus = [
    {
    name: "Books",
    path: "/customer/books",
    icon: <Book size={18} />
    },
    {
    name: "Genres",
    path: "/customer/genres",
    icon: <Layers size={18} />
    },
    {
    name: "Authors",
    path: "/customer/authors",
    icon: <User size={18} />
    },
    {
    name: "Transactions",
    path: "/customer/transactions",
    icon: <Receipt size={18} />
    }
    ];
    const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
    };
    return (
    <div className="min-h-screen flex bg-gray-100">
    {/* SIDEBAR */}
    <div className="w-64 bg-indigo-900 text-white flex flex-col justifybetween shadow-lg">
    <div>
    {/* LOGO */}
    <div className="p-6 border-b border-indigo-700">
    <h1 className="text-2xl font-bold">
    Book Store
    </h1>
    <p className="text-sm text-indigo-200 mt-1">
    Customer Panel
    </p>
    </div>
    {/* USER */}
    <div className="p-6 border-b border-indigo-700">
    <h2 className="font-semibold text-lg">
    {user.name}
    </h2>
    2
    <p className="text-sm text-indigo-200">
    {user.email}
    </p>
    </div>
    {/* MENU */}
    <div className="p-4 space-y-2">
    {menus.map((menu, index) => (
    <Link
    key={index}
    to={menu.path}
    className={`
     flex items-center gap-3 px-4 py-3 rounded-xl transition-all
    duration-200
    ${
    location.pathname === menu.path
    ? "bg-white text-indigo-900 font-semibold"
    : "hover:bg-indigo-800"
    }
    `}
    >
    {menu.icon}
    {menu.name}
    </Link>
    ))}
    </div>
    </div>
    {/* LOGOUT */}
    <div className="p-4 border-t border-indigo-700">
    <button
    onClick={logout}
    className="w-full flex items-center justify-center gap-2 bg-red-500
    hover:bg-red-600 py-3 rounded-xl transition"
    >
    <LogOut size={18} />
    Logout
    </button>
    </div>
    </div>
    {/* CONTENT */}
    <div className="flex-1 p-8 overflow-auto">
    <div className="bg-white rounded-2xl shadow-sm p-6 min-h-[90vh]">
    <Outlet />
    </div>
    </div>
    </div>
    );
    }
    