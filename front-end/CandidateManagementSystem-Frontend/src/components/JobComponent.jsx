import React, { useState, useEffect } from "react";
import { createJob, getJob, updateJob } from "../services/JobService";
import { useNavigate, useParams } from "react-router-dom";

const JobComponent = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requiredSkills, setRequiredSkills] = useState("");
  const [recruiterId, setRecruiterId] = useState("");
  const { id } = useParams();
  const navigator = useNavigate();

  useEffect(() => {
    if (id) {
      getJob(id)
        .then((response) => {
          const job = response.data;
          setTitle(job.title);
          setDescription(job.description);
          setRequiredSkills(job.requiredSkills);
          setRecruiterId(job.recruiterId);
        })
        .catch((error) => console.error(error));
    }
  }, [id]);

  function saveOrUpdateJob(e) {
    e.preventDefault();
    const job = { title, description, requiredSkills, recruiterId };

    if (id) {
      updateJob(id, job)
        .then(() => navigator("/jobs"))
        .catch((error) => console.error(error));
    } else {
      createJob(job)
        .then(() => navigator("/jobs"))
        .catch((error) => console.error(error));
    }
  }

  return (
    <div className="container">
      <h2 className="text-center">{id ? "Update Job" : "Add Job"}</h2>
      <div className="card col-md-6 offset-md-3">
        <div className="card-body">
          <form>
            <div className="form-group mb-2">
              <label>Title</label>
              <input
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="form-group mb-2">
              <label>Description</label>
              <textarea
                className="form-control"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="form-group mb-2">
              <label>Required Skills</label>
              <input
                type="text"
                className="form-control"
                value={requiredSkills}
                onChange={(e) => setRequiredSkills(e.target.value)}
              />
            </div>
            <div className="form-group mb-2">
              <label>Recruiter Id</label>
              <input
                type="number"
                className="form-control"
                value={recruiterId}
                onChange={(e) => setRecruiterId(e.target.value)}
              />
            </div>
            <button className="btn btn-success" onClick={saveOrUpdateJob}>
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JobComponent;
