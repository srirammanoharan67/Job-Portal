import { useEffect, useState } from 'react';
import API from '../services/api';

function JobList() {

    const [jobs, setJobs] = useState([]);

    useEffect(() => {
        API.get('jobs/')
            .then(response => {
                console.log(response.data);
                setJobs(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    return (
        <div>
            <h2>Available Jobs</h2>

            {jobs.map(job => (
                <div key={job.id}>
                    <h3>{job.title}</h3>
                    <p>Company: {job.company_name}</p>
                    <p>Location: {job.location}</p>
                    <p>Salary: {job.salary}</p>
                    <p>Job Type: {job.job_type}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default JobList;
