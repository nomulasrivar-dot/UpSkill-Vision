# UpSkill Vision – Your Learning Path 🎓🏢

**Infosys InStep Internship Project (Dec 2024 – Feb 2025)**  
*Engineered by Nomula Srivar Reddy (Software Engineering Intern)*

UpSkill Vision is an enterprise Learning and Development (L&D) platform architected to empower employees through personalized, self-paced learning while equipping managers and HR leaders with real-time analytics to track progress, evaluate skill gaps, and assess team competency through data-driven visualizations.

---

## 🏛️ System Architecture & Core Modules

The platform is designed across 7 modular subsystems:

```text
                               ┌─────────────────────────────────┐
                               │     UpSkill Vision Frontend     │
                               │   (React.js + Tailwind CSS)     │
                               └───────────────┬─────────────────┘
                                               │ RESTful API / JWT
                               ┌───────────────▼─────────────────┐
                               │          Flask Backend          │
                               │       (Python + RBAC Engine)    │
                               └───────┬───────────────┬─────────┘
                                       │               │
                        ┌──────────────▼──────┐ ┌──────▼─────────────┐
                        │ PostgreSQL Database │ │ Email Notification │
                        │  (SQLAlchemy ORM)   │ │  Service (SMTP)    │
                        └─────────────────────┘ └────────────────────┘
```

### Module Breakdown
1. **🔐 Login and Role Management System (RBAC)**:
   - 4-Tier RBAC architecture supporting **HR Admin**, **Instructor**, **Manager**, and **Participant**.
   - Custom, extensible permission matrices (read, edit, report, administrative access).
   - Dynamic role assignment and manager-team mapping for departmental oversight.
   - Multi-factor authentication support and secure password reset workflows.

2. **➕ New Course Creation and Notification**:
   - Interactive pop-up course creation form (Course ID, Title, Description, Instructor Assignment).
   - Automated duration calculus: computes `projected_end_date` dynamically from `start_date` and duration weeks.
   - Event-driven notification dispatch triggering automated email advisories to enrolled organizational cohorts.

3. **📚 Course Overview Section**:
   - Centralized repository of company courses showcasing Instructor, Duration, and Enrollment Status.
   - Real-time status badges: `Enrolled`, `Not Enrolled`, and `Completed`.
   - Dynamic tab filtering: **All Courses**, **Enrolled Courses**, **Completed Courses**.

4. **⚙️ Admin Edit Suite**:
   - Granular administrative suite allowing HR Admins & Instructors to update curriculum, schedules, and module availability.
   - Immutable **Audit Trail Log** tracking every administrative modification for compliance and transparency.

5. **📖 Detailed Course Insights**:
   - Granular module syllabus with learning points allocation and milestone completion status (`not started`, `in progress`, `completed`).
   - Integrated quiz and assessment engine tracking real-time pass/fail status and scoring telemetry.

6. **📊 Overall Individual Visualization Section**:
   - Visual scorecard featuring active course tallies, completion percentages, and aggregate learning points.
   - Visual distribution bar and progress element contrasting completed vs in-progress training milestones.

7. **📈 Manager/HR Progress & Performance Analytics**:
   - **Manager View**: Team member completion metrics, quiz scoring averages, and targeted employee drill-down.
   - **HR View**: Organization-wide adoption trends, completion rates, top performers, and skill gap identification.

---

## 🛠️ Technology Stack

| Component | Technologies |
| :--- | :--- |
| **Frontend** | React.js 18, React Router DOM, Vite, Chart.js, Tailwind CSS |
| **Backend** | Python 3.11+, Flask, Flask-RESTful, Flask-JWT-Extended |
| **Database** | PostgreSQL / SQLite with SQLAlchemy ORM |
| **Security** | Role-Based Access Control (RBAC), bcrypt hashing, JWT |
| **Testing** | Pytest, Integration test suites |

---

## ⚡ Getting Started

```bash
# Clone the repository
git clone https://github.com/nomulasrivar-dot/UpSkill-Vision.git
cd UpSkill-Vision

# Setup Flask Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
flask run

# Setup React Frontend (in another terminal)
cd ../frontend
npm install
npm run dev
```

---

## 👨‍💻 Developer & Internship Context
- **Developer**: Nomula Srivar Reddy
- **Role**: Software Engineering Intern
- **Organization**: Infosys InStep Internship, Bengaluru, India
- **Tenure**: Dec 2024 – Feb 2025
