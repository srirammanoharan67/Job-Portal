import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { Eye, EyeOff } from 'lucide-react';

function Register() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await API.post('auth/register/', formData);

            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (error) {
            const data = error.response?.data;

            setError(
                data
                    ? Object.values(data).flat().join(' ')
                    : 'Registration failed. Please try again.'
            );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
            >
                <h1 className="text-3xl font-bold text-center text-blue-600">
                    Create Account
                </h1>

                <p className="text-gray-500 text-center mt-2">
                    Join JobPortal today
                </p>

                {error && (
                    <p className="text-red-600 mt-4 text-sm">{error}</p>
                )}

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full border p-3 rounded-lg mt-6"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border p-3 rounded-lg mt-4"
                />

                <div className="relative mt-4">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Password (minimum 8 characters)"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength={8}
                        className="w-full border p-3 rounded-lg pr-12"
                    />

                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                    {showPassword ? (
                        <EyeOff size={20} />
                    ) : (
                        <Eye size={20} />
                    )}
                </button>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-3 rounded-lg mt-6 hover:bg-blue-700"
                >
                    Register
                </button>

                <p className="text-center text-gray-600 mt-5">
                    Already have an account?{' '}
                    <Link to="/login" className="text-blue-600">
                        Login
                    </Link>
                </p>

            </form>
        </div>
    );
}

export default Register;
