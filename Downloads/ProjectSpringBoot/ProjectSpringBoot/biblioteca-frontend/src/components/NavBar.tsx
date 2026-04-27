import { Link, useLocation } from "react-router-dom";

function Navbar() {

  const location = useLocation();

  const linkClass = (path: string) =>
    location.pathname === path
      ? "border-b-2 border-white pb-1"
      : "hover:text-blue-200 transition";

  return (

    <nav className="bg-blue-600 text-white shadow-md">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO / NOMBRE */}

        <div className="text-xl font-bold tracking-wide">
          <Link
            to="/"
            className={linkClass("/")}
          > Mi Biblioteca</Link>

        </div>

        {/* MENÚ */}

        <div className="flex gap-8 text-lg font-bold">

          <Link
            to="/panel"
            className={linkClass("/panel")}
          >
            Panel
          </Link>

          <Link
            to="/cv"
            className={linkClass("/cv")}
          >
            CV
          </Link>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;