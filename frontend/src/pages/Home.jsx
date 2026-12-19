import { useEffect, useState } from 'react';

import API from '../services/api';
import JobCard from '../components/JobCard';

function Home() {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState('');
    const [jobType, setJobType] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await API.get('jobs/');
                setJobs(response.data);
            } catch {
                setError('Unable to load jobs. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const filteredJobs = jobs.filter((job) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company_name.toLowerCase().includes(searchText) ||
            job.location.toLowerCase().includes(searchText);

        const matchesJobType =
            jobType === '' || job.job_type === jobType;

        return matchesSearch && matchesJobType;
    });

    const clearFilters = () => {
        setSearch('');
        setJobType('');
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">

            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-gray-800">
                    Find Your Dream Job
                </h1>

                <p className="text-gray-500 mt-3">
                    Discover opportunities and take the next step in your career.
                </p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border mb-8">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                    <input
                        type="text"
                        placeholder="Search job, company or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-3 w-full"
                    />

                    <select
                        value={jobType}
                        onChange={(e) => setJobType(e.target.value)}
                        className="border border-gray-300 rounded-lg px-4 py-3 w-full"
                    >
                        <option value="">All Job Types</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Part Time">Part Time</option>
                        <option value="Internship">Internship</option>
                        <option value="Remote">Remote</option>
                    </select>

                    <button
                        onClick={clearFilters}
                        className="bg-gray-800 text-white rounded-lg px-5 py-3 hover:bg-gray-700"
                    >
                        Clear Filters
                    </button>

                </div>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    Available Jobs
                </h2>

                <p className="text-gray-500">
                    {filteredJobs.length} jobs found
                </p>
            </div>

            {loading && (
                <p className="text-center text-gray-500">
                    Loading jobs...
                </p>
            )}

            {error && (
                <p className="text-center text-red-600">{error}</p>
            )}

            {!loading && !error && filteredJobs.length === 0 && (
                <p className="text-center text-gray-500 py-10">
                    No jobs found. Try changing your search or filters.
                </p>
            )}

            {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredJobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>
            )}

        </div>
    );
}

export default Home;
