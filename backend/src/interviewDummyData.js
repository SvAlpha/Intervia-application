// Synthetic interview fixture. All people, employers, and project details are fictional.
// ES module: import { resume, jobDescription, selfDescription } from './interviewDummyData.js';

const resume = `
ARJUN MEHTA
Full-Stack Developer | React.js | Node.js | TypeScript
Pune, Maharashtra, India
Email: arjun.mehta@example.com | Phone: +91 XXXXX XXXXX

PROFESSIONAL SUMMARY
Junior full-stack developer with 10 months of professional internship experience
building web applications, REST APIs, and internal business tools. Comfortable
with React, JavaScript, Node.js, Express, MongoDB, and PostgreSQL. Experienced
in authentication, role-based access control, API integration, debugging, and
working in small Agile teams. Interested in backend engineering, scalable web
applications, and improving application reliability.

EDUCATION
Bachelor of Technology in Computer Science and Engineering
Westbridge Institute of Technology, Pune
August 2022 – May 2026 | CGPA: 8.12/10
Relevant coursework: Data Structures and Algorithms, Database Management
Systems, Operating Systems, Computer Networks, Software Engineering.

TECHNICAL SKILLS
Languages: JavaScript (ES6+), TypeScript, C++, SQL, Python (basic)
Frontend: React.js, React Router, Context API, TanStack Query, HTML5, CSS3,
Tailwind CSS, responsive design
Backend: Node.js, Express.js, REST APIs, JWT, bcrypt, Zod, Socket.IO
Databases: MongoDB, Mongoose, PostgreSQL, Redis (basic)
Testing: Jest, Supertest, Postman
Tools: Git, GitHub, Docker (basic), GitHub Actions, VS Code, Linux (basic)
Deployment: Render, Vercel, MongoDB Atlas
Concepts: RBAC, pagination, database indexing, transactions, API validation,
error handling, OOP, MVC, Agile/Scrum

PROFESSIONAL EXPERIENCE
Software Developer Intern — Northline Digital Labs, Pune
January 2026 – October 2026
- Developed and maintained React components and Express REST APIs for an
  internal order and inventory management platform used by 35 employees.
- Implemented JWT-based authentication and authorization for administrator,
  warehouse operator, and sales roles, including server-side permission checks.
- Built paginated search and filtering endpoints using PostgreSQL. Reduced
  median response time from approximately 780 ms to 310 ms in a staging test
  with 50,000 seeded records by adding an index and removing unnecessary joins.
- Integrated frontend data fetching using TanStack Query and implemented
  loading, error, and empty states for dashboard components.
- Wrote 24 integration tests using Jest and Supertest covering authentication,
  invalid requests, authorization failures, and order creation.
- Investigated duplicate order submissions caused by repeated client requests;
  added a unique request identifier and database uniqueness constraint.
- Participated in sprint planning, pull request reviews, daily stand-ups, and
  bug triage in a five-person development team.
- Helped maintain a GitHub Actions workflow for running lint checks and tests.
  Production infrastructure and deployment approvals were owned by senior engineers.

PROJECTS
1. StockFlow — Inventory and Purchase Order Management System
   March 2026 – June 2026 | Personal project
   Stack: React, TypeScript, Node.js, Express, PostgreSQL, Tailwind CSS
   - Built supplier, product, stock movement, and purchase order modules.
   - Designed a normalized relational schema with foreign keys, constraints,
     and indexes for common inventory queries.
   - Used database transactions and conditional stock updates to prevent
     negative inventory during concurrent order requests.
   - Implemented role-based permissions and an append-only stock audit history.
   - Created low-stock alerts and a dashboard with filtering and pagination.
   - Deployed a demonstration version with seeded data; not used in production.

2. HireTrack — Job Application Tracker
   August 2025 – November 2025 | Personal project
   Stack: React, Express, MongoDB, Mongoose, JWT
   - Built an application tracker with status transitions, interview notes,
     search, and deadline reminders.
   - Implemented protected routes, password hashing, and ownership checks so
     users could access only their own application records.
   - Used a scheduled Node.js job to identify upcoming interview deadlines.
   - Added server-side validation, centralized error handling, and basic rate limiting.
   - Deployed the frontend on Vercel and the API on Render.

3. TeamDesk — Real-Time Team Task Board
   January 2025 – April 2025 | Academic project, team of four
   Stack: React, Node.js, Express, MongoDB, Socket.IO
   - Led the backend implementation of task creation, assignment, and status updates.
   - Integrated Socket.IO rooms to broadcast updates to members of the same workspace.
   - Added workspace membership checks and collaborated with two frontend developers.
   - Reconnection and missed-event recovery were only partially implemented.

ACHIEVEMENTS & ACTIVITIES
- Solved approximately 230 data structures and algorithms practice problems,
  primarily covering arrays, strings, hashing, binary search, trees, and graphs.
- Finalist in a college-level software development hackathon, 2025.
- Conducted two introductory Git and GitHub workshops for junior students.

LANGUAGES
English: Professional working proficiency | Hindi: Native | Marathi: Conversational
`.trim();

const jobDescription = `
JOB TITLE: Associate Full-Stack Software Engineer
COMPANY: Evercrest Systems Pvt. Ltd.
LOCATION: Pune, India (Hybrid; three days per week in office)
EMPLOYMENT TYPE: Full-time
EXPERIENCE: 0–2 years, including relevant internships
COMPENSATION: INR 5–8 LPA, based on interview performance and experience

ABOUT THE COMPANY
Evercrest Systems is a B2B SaaS company building workflow automation,
procurement, and operations management software for mid-sized businesses.
Our engineering team develops multi-tenant web applications, integrations,
and reporting tools. We value maintainable software, ownership, customer
feedback, and clear communication.

ROLE OVERVIEW
We are looking for an early-career full-stack engineer who can contribute to
customer-facing features across React applications, Node.js services, and
relational databases. You will collaborate with product managers, designers,
QA engineers, and senior developers to understand requirements, implement
features, investigate defects, and deliver reliable software incrementally.

KEY RESPONSIBILITIES
- Develop accessible, responsive, reusable React components using TypeScript.
- Design, implement, and maintain REST APIs with Node.js and Express.
- Design PostgreSQL schemas, write SQL queries, and investigate slow queries.
- Implement secure authentication, authorization, input validation, and tenant isolation.
- Integrate internal and third-party APIs, including webhook-based integrations.
- Write unit and integration tests for critical business logic and API endpoints.
- Investigate production defects using logs and reproduce issues systematically.
- Participate in code reviews, sprint planning, technical discussions, and documentation.
- Collaborate with senior engineers on CI/CD, containerization, and deployment.

REQUIRED QUALIFICATIONS
- Bachelor's degree in Computer Science, IT, or a related discipline, or equivalent skills.
- Strong fundamentals in JavaScript, including closures, promises, async/await,
  event loop behavior, and error handling.
- Practical knowledge of React hooks, component composition, state management,
  rendering behavior, and client-server data fetching.
- Experience building REST APIs using Node.js and Express.
- Understanding of relational databases, joins, normalization, indexing,
  transactions, and SQL injection prevention.
- Knowledge of HTTP methods, status codes, authentication, authorization, and
  common web application security risks.
- Ability to solve basic and intermediate coding problems involving common
  data structures and to explain time and space complexity.
- Familiarity with Git branches, pull requests, merge conflicts, and testing.
- Strong written and verbal communication and willingness to learn.

PREFERRED QUALIFICATIONS
- Experience with TypeScript in full-stack applications.
- Familiarity with Redis caching, cache invalidation, and background jobs.
- Exposure to AWS services such as EC2, S3, and RDS.
- Working knowledge of Docker, CI/CD pipelines, and Linux environments.
- Experience with API webhooks, idempotency, retries, and external integrations.
- Basic understanding of system design, observability, and multi-tenant SaaS.

WHAT SUCCESS LOOKS LIKE
Within the first 30 days, understand the existing codebase and deliver a small
bug fix with tests. Within 60 days, independently implement a scoped feature
with frontend, backend, and database changes under code review. Within 90 days,
contribute to a customer-facing workflow and explain its design trade-offs.

INTERVIEW PROCESS
Round 1: Online assessment covering coding, JavaScript, SQL, and debugging.
Round 2: Technical discussion covering projects, React, Node.js, databases,
API design, security, and practical problem-solving scenarios.
Round 3: Engineering manager discussion covering ownership, collaboration,
communication, learning ability, and handling ambiguous requirements.
`.trim();

const selfDescription = `
My name is Arjun Mehta. I graduated with a B.Tech in Computer Science in May
2026 and recently completed a ten-month software development internship at
Northline Digital Labs. I am currently looking for a full-time associate or
junior full-stack engineering role where I can build real products and develop
strong software engineering fundamentals.

My strongest area is backend development with Node.js and Express. I enjoy
designing APIs, thinking through database schemas, implementing authentication,
and debugging business logic. I have worked with both MongoDB and PostgreSQL.
I prefer PostgreSQL when the application has related entities and requires
transactional consistency, although I am still learning query optimization.

On the frontend, I am comfortable building React components, using useState,
useEffect, Context API, React Router, and TanStack Query. I can implement
responsive interfaces using Tailwind CSS, but advanced CSS layouts,
accessibility, and diagnosing unnecessary React re-renders are areas where I
need more practice. I have used TypeScript in personal projects and am comfortable
with interfaces, union types, and basic generics, but not advanced type utilities.

One project I am particularly proud of is StockFlow, my personal inventory
management application. Initially, I was updating stock by reading the current
quantity and then writing the new value. I realized that simultaneous requests
could cause incorrect quantities. I changed the implementation to use conditional
SQL updates inside transactions and added an audit table. I tested the behavior
with concurrent requests locally, although I have not load-tested the system
at production scale. I would like to be able to explain these design decisions
more clearly during an interview.

During my internship, I helped investigate a slow inventory endpoint. A senior
engineer showed me how to use EXPLAIN ANALYZE, and I implemented an index and
simplified a query with their guidance. I also worked on duplicate order requests
and learned why database-level constraints are important instead of relying only
on frontend button disabling. I usually try to reproduce a bug, isolate the
cause, make a small fix, and add a regression test before opening a pull request.

I have some exposure to Docker, Redis, and CI/CD. I can build a simple Docker
image and run services locally. I have used Redis for a small caching experiment,
but I have not implemented distributed caching in a production system. I have
never personally deployed an application on AWS or designed cloud infrastructure.
I have not implemented third-party payment webhooks in production either, though
I understand their basic request-response flow. My internship deployments were
managed by senior engineers.

For data structures and algorithms, I primarily use C++. I am comfortable
with arrays, hashing, sliding windows, binary search, and basic tree and graph
traversals. Dynamic programming, advanced graph algorithms, and solving unfamiliar
problems under time pressure are weaker areas. I sometimes jump into coding too
quickly instead of clarifying edge cases and explaining my approach first.

I work well in small teams and enjoy discussing requirements before implementing
a feature. In my academic project, we disagreed about whether to prioritize
real-time notifications or core task management. I suggested completing the
core workflow first and adding notifications afterward, which helped us finish
the demonstration on time. I am comfortable asking for feedback, but I sometimes
spend too long debugging independently before asking a teammate for help.

I am applying for the Associate Full-Stack Software Engineer role because it
matches my React, Node.js, and PostgreSQL experience while offering opportunities
to learn cloud services, testing, integrations, and production engineering.
My short-term goal is to become capable of owning a feature from requirement
analysis through implementation, testing, and deployment. Over the next three
years, I want to grow into an engineer who can contribute to system design and
make practical technical decisions.

For this mock interview, I would like realistic technical and behavioral
questions appropriate for a developer with less than one year of professional
experience. Please challenge my project claims, ask scenario-based follow-up
questions, and help identify gaps between my current skills and the job
requirements. I especially want to improve how I explain technical trade-offs,
communicate under pressure, and demonstrate ownership without exaggerating
my experience.
`.trim();

export { resume, jobDescription, selfDescription };
