import React, { useEffect, useState } from "react";
import { listJobs, deleteJob } from "../services/JobService";
import { useNavigate } from "react-router-dom";

const JobListComponent = () => {
  const [jobs, setJobs] = useState([]);
  const navigator = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  function fetchJobs() {
    listJobs()
      .then((response) => setJobs(response.data))
      .catch((error) => console.error(error));
  }

  function addJob() {
    navigator("/add-job");
  }

  function editJob(id) {
    navigator(`/edit-job/${id}`);
  }

  function removeJob(id) {
    deleteJob(id)
      .then(() => fetchJobs())
      .catch((error) => console.error(error));
  }

  function viewJob(id) {
    navigator(`/jobs/${id}`);
  }

  return (
    <div className="container">
      <h2 className="text-center">Jobs List</h2>
      <button className="btn btn-primary mb-2" onClick={addJob}>
        Add Job
      </button>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Job Id</th>
            <th>Title</th>
            <th>Description</th>
            <th>Required Skills</th>
            <th>Recruiter Id</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.id}</td>
              <td>{job.title}</td>
              <td>{job.description}</td>
              <td>{job.requiredSkills}</td>
              <td>{job.recruiterId}</td>
              <td>
                <button
                  className="btn btn-info"
                  onClick={() => editJob(job.id)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger ms-2"
                  onClick={() => removeJob(job.id)}
                >
                  Delete
                </button>
                {/* <button
                  className="btn btn-secondary ms-2"
                  onClick={() => viewJob(job.id)}
                >
                  View
                </button> */}
                <button className="btn btn-secondary ms-2"
  onClick={() => navigator(`/jobs/${job.id}`)}>
  View
</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobListComponent;
