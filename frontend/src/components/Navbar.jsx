import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <Link to="/" className="text-2xl font-bold text-blue-600">
                    JobPortal
                </Link>

                <div className="flex gap-6 items-center">

                    <Link to="/" className="text-gray-700 hover:text-blue-600">
                        Home
                    </Link>

                    {user ? (
                        <>
                            <Link to="/my-applications" className="text-gray-700 hover:text-blue-600">
                                My Applications
                            </Link>

                            <span className="text-gray-700">
                                Hello, {user.username}
                            </span>

                            <button
                                onClick={logout}
                                className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-700 hover:text-blue-600">
                                Login
                            </Link>

                            <Link to="/register" className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                                Register
                            </Link>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
