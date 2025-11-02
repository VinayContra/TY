# Database Data Structure - Complete Overview

Your MongoDB database stores data in **8 main collections**. Here's everything that gets saved:

---

## 📊 Database Collections Summary

| Collection Name | Description | Collection Count |
|----------------|-------------|------------------|
| `users` | Student accounts & profiles | 1 collection |
| `companies` | Company accounts & profiles | 1 collection |
| `jobs` | Job postings | 1 collection |
| `applications` | Student job applications | 1 collection |
| `interviewschedules` | Interview schedules | 1 collection |
| `userphases` | Student course enrollments | 1 collection |
| `certificates` | Student certificates | 1 collection |
| `otps` | OTP codes (auto-expires) | 1 collection |

---

## 1️⃣ Users Collection (`users`)

**Purpose**: Stores all student user accounts and profiles

### Data Stored:

```javascript
{
  // Manual Login Credentials
  manualLogin: {
    name: String,        // Student's name
    email: String,       // Login email
    password: String     // Hashed password
  },
  
  // Google OAuth Info
  googleInfo: {
    googleId: String,    // Google user ID
    email: String        // Google email
  },
  
  // Username (optional)
  usernameInfo: {
    username: String
  },
  
  // Student Profile Information
  studentInfo: {
    contactedEmail: String,     // Contact email
    name: String,               // Full name
    mobile: String,             // Phone number
    address: String,            // Home address
    collegeName: String,        // College name
    grNumber: String,           // GR/Enrollment number
    collegeAddress: String,     // College address
    city: String,               // City
    semester: String,           // Current semester (1, 2, 3, 4, etc.)
    branch: String              // Branch (CSE, IT, ECE, etc.)
  },
  
  // Email Verification
  emailVerification: {
    isVerified: Boolean,              // Email verified or not
    verificationToken: String,        // Verification token
    verificationTokenExpires: Date    // Token expiration
  },
  
  // User Role
  role: String,              // 'student' or 'admin'
  
  // Auto-generated timestamps
  createdAt: Date,           // Account creation date
  updatedAt: Date            // Last update date
}
```

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "manualLogin": {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "$2b$10$hashed..."
  },
  "studentInfo": {
    "name": "John Doe",
    "mobile": "9876543210",
    "collegeName": "Pune University",
    "semester": "5",
    "branch": "Computer Science"
  },
  "role": "student",
  "emailVerification": {
    "isVerified": true
  },
  "createdAt": "2025-01-15T10:30:00Z",
  "updatedAt": "2025-01-15T10:30:00Z"
}
```

---

## 2️⃣ Companies Collection (`companies`)

**Purpose**: Stores company accounts that post jobs

### Data Stored:

```javascript
{
  companyName: String,        // Company name
  email: String,              // Company email (unique)
  password: String,          // Hashed password
  
  // Contact Person Details
  contactPerson: {
    name: String,             // Contact person name
    designation: String,     // Job title
    phone: String            // Phone number
  },
  
  // Company Information
  companyDetails: {
    website: String,         // Company website
    industry: String,        // Industry type
    size: String,            // "1-50", "51-200", "201-500", "500+"
    location: String,        // Company location
    description: String,     // Company description
    logo: String            // Logo file path/URL
  },
  
  // Email Verification
  emailVerification: {
    isVerified: Boolean,
    verificationToken: String,
    verificationTokenExpires: Date
  },
  
  isActive: Boolean,         // Account active status
  role: String,              // 'company' or 'admin'
  createdAt: Date,
  updatedAt: Date
}
```

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "companyName": "Tech Solutions Inc",
  "email": "hr@techsolutions.com",
  "contactPerson": {
    "name": "Jane Smith",
    "designation": "HR Manager",
    "phone": "9876543210"
  },
  "companyDetails": {
    "website": "https://techsolutions.com",
    "industry": "Technology",
    "size": "201-500",
    "location": "Mumbai, India"
  },
  "isActive": true,
  "createdAt": "2025-01-15T10:30:00Z"
}
```

---

## 3️⃣ Jobs Collection (`jobs`)

**Purpose**: Stores job postings created by companies

### Data Stored:

```javascript
{
  companyId: ObjectId,       // Reference to Company
  title: String,              // Job title
  description: String,        // Job description
  jobDescriptionFile: String, // Path to uploaded JD file (PDF/DOC)
  
  // Job Requirements
  requirements: {
    minSemester: Number,              // Minimum semester required
    requiredBranch: [String],         // ["CSE", "IT", "ECE"]
    requiredSkills: [String],         // ["JavaScript", "React"]
    minCGPA: Number,                  // Minimum CGPA
    requiredPhases: [String],         // ["Phase 1", "Phase 2"]
    experience: String                 // "0-2 years", "Fresher"
  },
  
  jobType: String,            // 'Full Time', 'Part Time', 'Internship', 'Contract'
  location: String,           // Job location
  salaryRange: {
    min: Number,              // Minimum salary
    max: Number,              // Maximum salary
    currency: String          // Default: 'INR'
  },
  applicationDeadline: Date,  // Application deadline
  interviewDate: Date,        // Interview date
  
  status: String,            // 'active', 'closed', 'draft'
  totalApplications: Number, // Count of applications received
  selectedCount: Number,     // Count of selected candidates
  createdAt: Date,
  updatedAt: Date
}
```

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439013",
  "companyId": "507f1f77bcf86cd799439012",
  "title": "Full Stack Developer",
  "description": "We are looking for a full stack developer...",
  "requirements": {
    "minSemester": 5,
    "requiredBranch": ["CSE", "IT"],
    "requiredSkills": ["JavaScript", "React", "Node.js"],
    "minCGPA": 7.5
  },
  "jobType": "Full Time",
  "location": "Mumbai",
  "salaryRange": {
    "min": 500000,
    "max": 800000,
    "currency": "INR"
  },
  "status": "active",
  "totalApplications": 25,
  "createdAt": "2025-01-15T10:30:00Z"
}
```

---

## 4️⃣ Applications Collection (`applications`)

**Purpose**: Stores student applications for jobs

### Data Stored:

```javascript
{
  studentId: ObjectId,       // Reference to User (student)
  jobId: ObjectId,           // Reference to Job
  companyId: ObjectId,       // Reference to Company
  
  resume: String,            // Path to uploaded resume file
  coverLetter: String,       // Optional cover letter text
  
  status: String,            // 'pending', 'under_review', 'shortlisted', 
                            // 'interview_scheduled', 'selected', 'rejected'
  
  appliedAt: Date,           // Application submission date
  reviewedAt: Date,          // When company reviewed the application
  
  rejectionReason: String,   // Reason if rejected
  interviewFeedback: String, // Feedback after interview
  
  // Failure Tracking
  isFailed: Boolean,         // True if student failed
  failureReason: String,     // Reason for failure
  
  // Criteria Matching Info
  matchedCriteria: Object,   // Which criteria were matched
  createdAt: Date,
  updatedAt: Date
}
```

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439014",
  "studentId": "507f1f77bcf86cd799439011",
  "jobId": "507f1f77bcf86cd799439013",
  "companyId": "507f1f77bcf86cd799439012",
  "resume": "/uploads/resumes/1234567890-resume.pdf",
  "status": "shortlisted",
  "appliedAt": "2025-01-16T10:00:00Z",
  "reviewedAt": "2025-01-17T14:30:00Z",
  "isFailed": false
}
```

---

## 5️⃣ InterviewSchedules Collection (`interviewschedules`)

**Purpose**: Stores scheduled interview details

### Data Stored:

```javascript
{
  companyId: ObjectId,       // Reference to Company
  jobId: ObjectId,           // Reference to Job
  applicationId: ObjectId,   // Reference to Application (optional)
  studentId: ObjectId,       // Reference to User (student)
  
  interviewType: String,     // 'Technical', 'HR', 'Managerial', 'Final', 'Other'
  scheduledDate: Date,       // Interview date
  scheduledTime: String,     // "10:00 AM - 11:00 AM"
  venue: String,            // Physical address or virtual link
  
  isVirtual: Boolean,        // True for virtual interviews
  meetingLink: String,       // Meeting link (if virtual)
  instructions: String,       // Additional instructions
  
  status: String,           // 'scheduled', 'completed', 'cancelled', 'rescheduled'
  reminderSent: Boolean,     // Email reminder sent or not
  createdAt: Date,
  updatedAt: Date
}
```

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439015",
  "companyId": "507f1f77bcf86cd799439012",
  "studentId": "507f1f77bcf86cd799439011",
  "jobId": "507f1f77bcf86cd799439013",
  "interviewType": "Technical",
  "scheduledDate": "2025-01-25T00:00:00Z",
  "scheduledTime": "10:00 AM - 11:00 AM",
  "venue": "Office Building, Floor 5, Room 502",
  "isVirtual": false,
  "status": "scheduled",
  "createdAt": "2025-01-20T10:00:00Z"
}
```

---

## 6️⃣ UserPhases Collection (`userphases`)

**Purpose**: Stores student course enrollments and progress

### Data Stored:

```javascript
{
  userId: ObjectId,          // Reference to User (student)
  
  phases: [
    {
      id: Number,            // Phase ID (1, 2, 3, 4, 5)
      title: String,          // "Phase 1: MERN Stack Development"
      duration: String,       // "6 months learning + 1 month project"
      description: String,
      topics: [String],       // ["HTML, CSS, JavaScript", "React"]
      objective: String,
      charges: String,        // "₹499 / month"
      locked: Boolean,        // Phase locked or unlocked
      
      // Modules within phase
      module: {
        "1": {
          name: String,       // "HTML, CSS, JavaScript"
          markAsDone: Boolean
        },
        "2": {
          name: String,
          markAsDone: Boolean
        }
        // ... more modules
      }
    }
    // ... more phases
  ]
}
```

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439016",
  "userId": "507f1f77bcf86cd799439011",
  "phases": [
    {
      "id": 1,
      "title": "Phase 1: MERN Stack Development",
      "locked": false,
      "module": {
        "1": {
          "name": "HTML, CSS, JavaScript",
          "markAsDone": true
        },
        "2": {
          "name": "NodeJs, Express",
          "markAsDone": false
        }
      }
    }
  ]
}
```

---

## 7️⃣ Certificates Collection (`certificates`)

**Purpose**: Stores student uploaded certificates

### Data Stored:

```javascript
{
  userId: ObjectId,          // Reference to User (student)
  certificateName: String,   // Certificate name
  filePath: String,          // Path to certificate file (e.g., "/uploads/xyz.pdf")
  uploadedAt: Date           // Upload timestamp
}
```

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439017",
  "userId": "507f1f77bcf86cd799439011",
  "certificateName": "React Certification",
  "filePath": "/uploads/1761983234464-certificate.pdf",
  "uploadedAt": "2025-01-15T12:00:00Z"
}
```

---

## 8️⃣ OTPs Collection (`otps`)

**Purpose**: Stores OTP codes for password reset and email verification

### Data Stored:

```javascript
{
  email: String,             // Email address
  otp: String,               // 6-digit OTP code
  purpose: String,           // 'password-reset' or 'email-verification'
  expiresAt: Date,           // Expiration time (auto-deletes after)
  isUsed: Boolean,           // Whether OTP was used
  attempts: Number,           // Failed verification attempts
  createdAt: Date,
  updatedAt: Date
}
```

**Note**: This collection has **TTL (Time To Live)** - expired OTPs are automatically deleted by MongoDB.

### Example Document:
```json
{
  "_id": "507f1f77bcf86cd799439018",
  "email": "john@example.com",
  "otp": "123456",
  "purpose": "password-reset",
  "expiresAt": "2025-01-15T10:40:00Z",
  "isUsed": false,
  "attempts": 0,
  "createdAt": "2025-01-15T10:30:00Z"
}
```

---

## 📁 File Storage (Not in Database)

These files are stored on disk, but file paths are saved in the database:

### Location: `Backend/uploads/`

1. **Resumes**: `Backend/uploads/resumes/`
   - Student uploaded resumes (PDF/DOC/DOCX)
   - Path stored in `applications.resume`

2. **Job Descriptions**: `Backend/uploads/job-descriptions/`
   - Company uploaded JD files (PDF/DOC/DOCX)
   - Path stored in `jobs.jobDescriptionFile`

3. **Certificates**: `Backend/uploads/` (existing)
   - Student uploaded certificates
   - Path stored in `certificates.filePath`

---

## 🔗 Relationships Between Collections

```
User (Student)
  ├──→ UserPhases (course enrollments)
  ├──→ Certificates (uploaded certificates)
  ├──→ Applications (job applications)
  └──→ InterviewSchedules (interview schedules)

Company
  ├──→ Jobs (job postings)
  ├──→ Applications (applications received)
  └──→ InterviewSchedules (scheduled interviews)

Job
  ├──→ Applications (applications received)
  └──→ InterviewSchedules (related interviews)

Application
  └──→ InterviewSchedule (if interview scheduled)
```

---

## 📊 Data Flow Summary

1. **User Registration** → Saved in `users` collection
2. **Company Registration** → Saved in `companies` collection
3. **Job Posting** → Saved in `jobs` collection
4. **Student Applies** → Saved in `applications` collection
5. **Interview Scheduled** → Saved in `interviewschedules` collection
6. **Course Enrollment** → Saved in `userphases` collection
7. **Certificate Upload** → Saved in `certificates` collection
8. **OTP Generation** → Saved in `otps` collection (auto-expires)

---

## 💾 Database Size Estimates

- **Users**: ~2-5 KB per student
- **Companies**: ~1-3 KB per company
- **Jobs**: ~3-8 KB per job (depends on description length)
- **Applications**: ~1-2 KB per application
- **InterviewSchedules**: ~500 bytes per schedule
- **UserPhases**: ~5-15 KB per student (depends on enrollments)
- **Certificates**: ~500 bytes per certificate (file path only)
- **OTPs**: ~200 bytes per OTP (auto-deletes)

**Total Estimated Size**: 
- 100 students: ~500 KB
- 1000 students: ~5 MB
- 100 companies: ~300 KB
- 1000 jobs: ~5-8 MB

---

## 🔒 Security Notes

- **Passwords**: Stored as hashed (bcrypt), never plain text
- **JWT Tokens**: Not stored in database (stateless)
- **OTPs**: Auto-expire after 10 minutes
- **Email Verification**: Tokens expire after 24 hours

---

This is everything that gets saved in your MongoDB database! 🎉

