import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import API from '../services/api';
import { useAuth } from '../context/AuthContext';

function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [applying, setApplying] = useState(false);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await API.get(`jobs/${id}/`);
                setJob(response.data);
            } catch {
                setError('Unable to load job details.');
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setApplying(true);
        setMessage('');
        setError('');

        try {
            await API.post('applications/', {
                job: Number(id)
            });

            setMessage('Application submitted successfully!');
        } catch (err) {
            const data = err.response?.data;

            setError(
                data?.job?.[0] ||
                data?.detail ||
                'Unable to submit your application.'
            );
        } finally {
            setApplying(false);
        }
    };

    if (loading) {
        return <p className="text-center mt-10">Loading job details...</p>;
    }

    if (error && !job) {
        return <p className="text-center text-red-600 mt-10">{error}</p>;
    }

    if (!job) return null;

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">

            <Link to="/" className="text-blue-600 hover:underline">
                Back to Jobs
            </Link>

            <div className="bg-white rounded-xl shadow-sm border p-8 mt-5">

                <h1 className="text-3xl font-bold text-gray-800">
                    {job.title}
                </h1>

                <p className="text-gray-500 text-lg mt-2">
                    {job.company_name}
                </p>

                <div className="mt-5 space-y-3 text-gray-600">
                    <p>Location: {job.location}</p>
                    <p>Job Type: {job.job_type}</p>
                    <p>Salary: {job.salary || 'Not specified'}</p>
                </div>

                <hr className="my-6" />

                <h2 className="text-xl font-bold">Job Description</h2>
                <p className="text-gray-600 mt-3 whitespace-pre-line">
                    {job.description}
                </p>

                <h2 className="text-xl font-bold mt-6">Requirements</h2>
                <p className="text-gray-600 mt-3 whitespace-pre-line">
                    {job.requirements}
                </p>

                {message && (
                    <p className="text-green-600 mt-6">{message}</p>
                )}

                {error && (
                    <p className="text-red-600 mt-6">{error}</p>
                )}

                <button
                    onClick={handleApply}
                    disabled={applying || !!message}
                    className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                    {applying ? 'Applying...' : message ? 'Applied' : 'Apply Now'}
                </button>

            </div>
        </div>
    );
}

export default JobDetails;
