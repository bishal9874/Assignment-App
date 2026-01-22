import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, LockKeyhole } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isFaculty = location.pathname.includes('faculty');

  return (
    <nav className="bg-indigo-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 font-bold text-xl">
            <GraduationCap className="h-8 w-8" />
            <span>Assignment Portal</span>
          </div>
          <div className="flex gap-4">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition ${!isFaculty ? 'bg-indigo-700' : 'hover:bg-indigo-500'}`}
            >
              Student
            </Link>
            <Link 
              to="/faculty" 
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition ${isFaculty ? 'bg-indigo-700' : 'hover:bg-indigo-500'}`}
            >
              <LockKeyhole className="h-4 w-4" /> Faculty
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;