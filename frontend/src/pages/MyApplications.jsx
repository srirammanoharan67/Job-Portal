import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import API from '../services/api';
import { useAuth } from '../context/AuthContext';

function MyApplications() {
    const { user } = useAuth();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const response = await API.get('applications/my/');
                setApplications(response.data);
            } catch {
                setError('Unable to load your applications.');
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    if (!user) {
        return (
            <div className="text-center mt-16">
                <p>Please login to view your applications.</p>
                <Link to="/login" className="text-blue-600">
                    Login
                </Link>
            </div>
        );
    }

    if (loading) {
        return <p className="text-center mt-10">Loading applications...</p>;
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-10">

            <h1 className="text-3xl font-bold text-gray-800">
                My Applications
            </h1>

            {error && (
                <p className="text-red-600 mt-5">{error}</p>
            )}

            {!error && applications.length === 0 && (
                <p className="text-gray-500 mt-6">
                    You haven't applied for any jobs yet.
                </p>
            )}

            <div className="grid gap-5 mt-8">

                {applications.map((application) => (
                    <div
                        key={application.id}
                        className="bg-white border rounded-xl p-6 shadow-sm"
                    >
                        <h2 className="text-xl font-bold text-gray-800">
                            {application.job_details.title}
                        </h2>

                        <p className="text-gray-500 mt-1">
                            {application.job_details.company_name}
                        </p>

                        <p className="text-gray-600 mt-3">
                            Location: {application.job_details.location}
                        </p>

                        <p className="text-gray-600 mt-2">
                            Applied on: {new Date(application.applied_on).toLocaleDateString()}
                        </p>

                        <p className="mt-3">
                            Status: <span className="font-semibold text-blue-600">
                                {application.status}
                            </span>
                        </p>

                    </div>
                ))}

            </div>
        </div>
    );
}

export default MyApplications;
