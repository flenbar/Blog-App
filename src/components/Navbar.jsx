import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-green-600">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-white text-2xl font-bold">
          BLOG APP
        </h1>

        <div className="flex gap-6">
          <NavLink
            to="/"
            className="text-white hover:text-gray-200"
          >
            Home
          </NavLink>

          <NavLink
            to="/create"
            className="text-white hover:text-gray-200"
          >
            Create Post
          </NavLink>

          <NavLink
            to="/bookmarks"
            className="text-white hover:text-gray-200"
          >
            Bookmarks
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;