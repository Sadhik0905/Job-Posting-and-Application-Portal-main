                        **Job Posting and Application Portal**  

A full-stack web application that allows recruiters to post jobs and candidates to apply for them.  
This project builds upon the **Candidate Management System** (Project 1) and introduces **relational modeling** with jobs and applications.  

--------------------------
## 🚀 Features  

### Candidate Management  
- Add, view, update, and delete candidates.  
- Store candidate details (name, email, phone, status, resume link).  

### Job Management  
- Add, view, update, and delete job postings.  
- Store job details (title, description, required skills, recruiter ID).  

### Applications (Many-to-Many Relationship)  
- A candidate can apply for multiple jobs.  
- A job can have multiple applicants.  
- View all candidates who applied to a specific job.  

---

## 🗄️ Database Schema  

### Tables  
- **candidates**: Stores candidate details.  
- **jobs**: Stores job postings.  
- **applications**: Links candidates and jobs (many-to-many).  

### ER Diagram  :-
(Job table data)

<img width="1162" height="276" alt="JOB_DB_schema-data" src="https://github.com/user-attachments/assets/9f41ab83-94b2-4960-923d-b8df222892f1" />

(Application table data)
<img width="494" height="293" alt="Applications_Schema-DB" src="https://github.com/user-attachments/assets/203be7cf-b736-4e5c-865c-f0446bbac05d" />



--------------

## ⚙️ Backend (Spring Boot)  

### Technology Stack  
- **Java 17+**  
- **Spring Boot** (REST APIs)  
- **Spring Data JPA** (ORM)  
- **MySQL** (Database)  
- **Lombok** (Reduce boilerplate)  

### Setup Instructions  

1. Clone the repository:  
   ```bash
   git clone https://github.com/your-username/job-portal.git
   cd job-portal/backend
Configure application.properties:

properties
Copy code
spring.datasource.url=jdbc:mysql://localhost:3306/jobportal
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
Run the application:

bash
Copy code
mvn spring-boot:run


-------------------------
**API Endpoints**


1) **Candidate APIs**

   ->GET /api/candidates → List all candidates
   ->POST /api/candidates → Add new candidate
   ->GET /api/candidates/{id} → Get candidate by ID
   ->PUT /api/candidates/{id} → Update candidate
   ->DELETE /api/candidates/{id} → Delete candidate

2)**Job APIs**

  ->GET /api/jobs → List all jobs
  ->POST /api/jobs → Add new job
  ->GET /api/jobs/{id} → Get job by ID
  ->PUT /api/jobs/{id} → Update job
  ->DELETE /api/jobs/{id} → Delete job

3)**Application APIs**

->POST /api/jobs/{jobId}/apply → Candidate applies for a job

{ "candidateId": 1 }


->GET /api/jobs/{jobId}/applicants → Get all applicants for a job

Postman Testing images:- 
1) get job 

<img width="1384" height="842" alt="GET_JOB_api" src="https://github.com/user-attachments/assets/a5f96f26-dfd5-4dbf-b749-90b1c02163e0" />

2) Post 
<img width="1361" height="789" alt="POST_JOB_API" src="https://github.com/user-attachments/assets/36b9b3f9-9ef7-43d7-9222-fc07cf7d2564" />

3) put
<img width="1371" height="754" alt="PUT_JOB_API" src="https://github.com/user-attachments/assets/315be29d-8c88-4f0b-848b-d73ca0491983" />
4)delete
<img width="1371" height="682" alt="DEL_JOB_API" src="https://github.com/user-attachments/assets/e765c19c-7b6f-42c2-8424-cdb99a998f55" />


---------------------

🎨 **Frontend (React + Vite)**


**Technology Stack**

->React 18
->React Router DOM
->Axios (API calls)
->Bootstrap 5 (UI styling)
--------------------------

**Setup Instructions**

1) Navigate to frontend folder:

      cd ../frontend/CandidateManagementSystem-Frontend


2) Install dependencies:

      npm install


3) Run frontend:

      npm run dev


4) Open browser at:

      http://localhost:3000
   ---------------------------------------------------

**Frontend Pages**

1)Candidate Screens
      ->Candidate List (/candidates)
      ->Add Candidate (/add-candidate)


2)Job Screens

      ->Job List (/jobs)
      ->Add Job (/add-job)
      ->Job Details + Apply Button (/jobs/:id)

      
front-end output images:-
Job list
<img width="1907" height="968" alt="List_Of_Jobs_Front-end" src="https://github.com/user-attachments/assets/80c88af1-cfc6-4c01-abad-95ab75ba44ea" />

Update job post
<img width="1919" height="673" alt="Update_Job_post" src="https://github.com/user-attachments/assets/2885c3c9-6cb4-4c6d-a6e8-7e340199a8ba" />

View and Apply job list
<img width="1742" height="897" alt="View ApplyJobList" src="https://github.com/user-attachments/assets/d65a6013-42f8-4b67-ad00-d2d05002bba3" />

--------------------------
**🧑‍💻 Coding Standards**

1)Naming Conventions:

      ->Java: getCandidateById, updateJob
      ->JS: getJobDetails, applyToJob

2)Comments:

  Explain complex logic, avoid obvious comments.

          Example:
          
          // This method inserts a new row into the applications table,
          // linking a candidate to a specific job.
          public void applyToJob(Long jobId, Long candidateId) { ... }
--------------------------------------------
📊 **Future Enhancements**

->Add authentication (login/signup).

->Allow file upload for resumes.

->Add recruiter dashboard with analytics.
------------------------------------------
👩‍💻 Author

Shaik Nazma

LinkedIn: linkedin.com/in/shaik-nazma-556982224

GitHub: github.com/sknazzu

