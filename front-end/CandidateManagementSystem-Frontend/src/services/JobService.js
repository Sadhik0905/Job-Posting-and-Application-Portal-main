 import axios from "axios";

const REST_API_BASE_URL = "http://localhost:8081/api/jobs";

export const listJobs = () => axios.get(REST_API_BASE_URL);

export const createJob = (job) => axios.post(REST_API_BASE_URL, job);

export const getJob = (jobId) => axios.get(`${REST_API_BASE_URL}/${jobId}`);

export const updateJob = (jobId, job) =>
  axios.put(`${REST_API_BASE_URL}/${jobId}`, job);

export const deleteJob = (jobId) =>
  axios.delete(`${REST_API_BASE_URL}/${jobId}`);

export const getApplicants = (jobId) =>
  axios.get(`${REST_API_BASE_URL}/${jobId}/applicants`);

export const applyToJob = (jobId, body) =>
  axios.post(`${REST_API_BASE_URL}/${jobId}/apply`, body);

