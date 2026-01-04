\# LearnEase Pro 🎓  

\*\*A MERN Stack Learning Management System (LMS)\*\*



LearnEase Pro is a full-stack Learning Management System built using the MERN stack.  

It demonstrates real-world authentication, role-based authorization, and secure backend APIs, along with a polished React frontend.



This project was developed as a \*\*capstone-level application\*\* and is feature-complete, functional, and production-style in structure.



---



\## 🚀 Features



\### 🔐 Authentication \& Authorization

\- User registration (learners only)

\- Secure login using bcrypt-hashed passwords

\- Forgot password \& reset flow (demo-based)

\- Role-based authorization enforced via middleware

\- Roles:

&nbsp; - \*\*Admin\*\*

&nbsp; - \*\*Faculty\*\*

&nbsp; - \*\*Learner\*\*



\### 📚 Course Management

\- Admin:

&nbsp; - Create, edit, delete courses

&nbsp; - Publish or draft courses

\- Faculty:

&nbsp; - Edit existing courses (no create/delete)

\- Learners:

&nbsp; - View published courses

&nbsp; - Request access to courses



\### 📨 Course Access Requests

\- Learners can request access to published courses

\- Admin \& Faculty can:

&nbsp; - View pending requests

&nbsp; - Approve or deny access

\- Requests update in real time in the UI



\### 🎨 Frontend UI

\- Public marketing-style homepage

\- Authentication pages (login, signup, forgot/reset password)

\- Role-based dashboards

\- Responsive, card-based layout

\- Clean, modern UI using custom CSS



---



\## 🛠️ Tech Stack



\### Frontend

\- React

\- CSS (custom styling)

\- Fetch API



\### Backend

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- bcryptjs



\### Security \& Architecture

\- Password hashing with bcrypt

\- Role-based access control via middleware

\- RESTful API structure

\- Separation of concerns (routes, middleware, models)



---



\## 📁 Project Structure



```text

Client/

&nbsp; ├── src/

&nbsp; │   ├── pages/

&nbsp; │   │   └── public/        # Home page \& public views

&nbsp; │   ├── App.js

&nbsp; │   ├── App.css

&nbsp; │   └── index.js



Server/

&nbsp; ├── routes/

&nbsp; │   ├── authRoutes.js

&nbsp; │   ├── adminRoutes.js

&nbsp; │   └── courseRoutes.js

&nbsp; ├── middleware/

&nbsp; │   ├── authenticateUser.js

&nbsp; │   └── roleMiddleware.js

&nbsp; ├── models/

&nbsp; │   ├── User.js

&nbsp; │   ├── Course.js

&nbsp; │   └── CourseAccessRequest.js

&nbsp; ├── seedAdmin.js

&nbsp; └── server.js



