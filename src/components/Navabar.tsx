import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black text-blue-600 tracking-tighter">LMS.PRO</Link>
        <div className="flex items-center gap-8 font-medium text-gray-600">
          <Link to="/dashboard" className="hover:text-blue-600 transition">Cours</Link>
          <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition shadow-md">
            S'identifier
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;