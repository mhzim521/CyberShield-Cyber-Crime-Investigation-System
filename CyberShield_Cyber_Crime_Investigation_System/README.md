# CyberShield — Complete Cyber Crime Investigation & Digital Forensics System

This version includes a full usable frontend for the backend endpoints already included in the project.

## Roles and complete UI
### Victim
- Login / Sign up
- Dashboard
- Submit cyber crime report
- Crime type, priority, incident date, location and description
- Evidence attachment
- Case list with search/filter
- Case detail and status tracking

### Cyber Crime Officer
- Role-based login
- Dashboard
- Investigation queue
- Case search/filter
- Case details
- Evidence upload
- Evidence hash display
- Suspect profile creation
- Investigation timeline/update
- Case status change

### Forensic Analyst
- Role-based login
- Forensic Center
- Assigned evidence queue
- Case evidence overview
- SHA-256 integrity information
- Metadata summary
- Full evidence verification UI
- Case status change

### Admin
- Dashboard analytics
- Case status analytics
- User/personnel directory
- Officer and forensic analyst creation
- Case assignment UI
- Officer + forensic analyst assignment
- Case workload snapshot
- Full case detail and management

## Backend
- Node.js + Express
- MySQL
- JWT authentication
- bcrypt password hashing
- Multer uploads
- SHA-256 server-side evidence hashing
- Role middleware
- Audit log database
- Case assignment API
- Evidence verification API
- Investigation updates API
- Suspect profile API

## Run
1. Import `Server/database.sql` into MySQL/phpMyAdmin.
2. `cd Server && npm install`
3. Copy `.env.example` to `.env` and set MySQL credentials.
4. `npm run seed:admin`
5. `npm run dev`
6. `cd Client && npm install && npm run dev`
7. Open http://localhost:5173

Default admin:
`admin@cybershield.local`
`Admin@123`

Backend:
`http://localhost:5000`

Frontend:
`http://localhost:5173`


## Admin full-control features in this version
- Admin-only Control Center protected by server-side `role("admin")` middleware
- Overview analytics and workload snapshot
- User & Access Control tab
- Change user name, email, phone, department, badge/employee ID
- Change user role between Admin / Officer / Forensic / Victim
- Optional admin password reset
- Delete non-admin user accounts
- Prevent admin from removing own admin access
- Case Control tab for every case and direct assignment/management
- Assign Cyber Crime Officer and Forensic Analyst
- Admin case status management
- Audit Logs tab for traceability
- Admin can create Officer / Forensic accounts from Staff Management


## Frontend structure
The React frontend is now organized into `Client/src/pages` for each major screen and `Client/src/components` for shared layout/UI. The evidence upload route is also wired to Multer so `FormData` file uploads reach `req.file`.

### Run
```powershell
cd Server
npm install
npm run dev
```
In another terminal:
```powershell
cd Client
npm install
npm run dev
```
