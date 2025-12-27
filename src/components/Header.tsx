import { Link } from "react-router-dom";

export function Header() {
  return (
    <header className="bg-gray-800 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">React App</h1>
        <nav className="flex gap-8">
          <Link to="/" className="hover:text-teal-200 transition-colors">
            Home
          </Link>
          <Link to="/users" className="hover:text-teal-200 transition-colors">
            Users
          </Link>
        </nav>
      </div>
    </header>
  );
}
