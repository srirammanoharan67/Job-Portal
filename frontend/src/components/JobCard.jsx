import { Link } from 'react-router-dom';

function JobCard({ job }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">

            <div className="flex justify-between items-start">

                <div>
                    <h2 className="text-xl font-bold text-gray-800">
                        {job.title}
                    </h2>

                    <p className="text-gray-500 mt-1">
                        {job.company_name}
                    </p>
                </div>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {job.job_type}
                </span>

            </div>

            <div className="mt-5 space-y-2 text-gray-600">
                <p>Location: {job.location}</p>
                <p>Salary: {job.salary || 'Not specified'}</p>
            </div>

            <Link
                to={`/jobs/${job.id}`}
                className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
                View Details
            </Link>

        </div>
    );
}

export default JobCard;
