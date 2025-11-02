# Company Dashboard Login Guide

## 🚀 Quick Steps to Login

### Step 1: Navigate to Company Login Page

**URL**: `http://localhost:5173/company/login`

Or from your frontend:
- Open your browser
- Go to: `http://localhost:5173/company/login`

---

### Step 2: Enter Your Credentials

**Required Fields:**
- **Email**: Your company email address
- **Password**: Your company password

**Example:**
```
Email: hr@techsolutions.com
Password: ********
```

---

### Step 3: Click Login

Click the **"Login"** button and you'll be redirected to the company dashboard.

---

## 📋 Before You Can Login - Registration Required

If you don't have a company account yet, you need to register first:

### Registration Steps:

1. **Go to Registration Page**
   - URL: `http://localhost:5173/company/register`
   - Or click "Register here" link on login page

2. **Fill Required Information:**
   - ✅ **Company Name** (Required)
   - ✅ **Email** (Required)
   - ✅ **Password** (Required - min 6 characters)
   - ✅ **Confirm Password** (Required)

3. **Optional Information:**
   - Contact Person (Name, Designation, Phone)
   - Company Details (Website, Industry, Size, Location, Description)

4. **Submit Registration**
   - Click "Register" button
   - You'll receive an email verification link

5. **Verify Your Email**
   - Check your email inbox
   - Click the verification link
   - Email verification is **REQUIRED** before login

6. **Login After Verification**
   - Go back to login page
   - Enter your email and password
   - You'll be redirected to dashboard

---

## ✅ Login Requirements Checklist

Before logging in, make sure:

- [ ] You have registered a company account
- [ ] Your email has been verified (check inbox)
- [ ] Backend server is running (`npm run dev` in Backend folder)
- [ ] Frontend server is running (`npm run dev` in frontend folder)
- [ ] MongoDB database is connected

---

## 🔐 Login Process Details

### What Happens When You Login:

1. **Frontend sends request** to `/api/company/auth/login`
2. **Backend validates:**
   - Email exists in database
   - Password is correct
   - Email is verified (`emailVerification.isVerified = true`)
   - Account is active (`isActive = true`)
3. **Backend creates JWT token** and sets it as cookie
4. **Frontend redirects** to `/company/dashboard`

### Authentication:
- Uses **JWT (JSON Web Token)** stored in cookies
- Token expires after **7 days**
- Cookie is **httpOnly** for security

---

## 🎯 After Successful Login

You'll be redirected to **Company Dashboard** (`/company/dashboard`) where you can:

1. **Jobs Tab**: 
   - View all your job postings
   - Create new job postings
   - Edit/Delete jobs

2. **Applications Tab**:
   - View all applications received
   - Update application status
   - View student resumes

3. **Interview Schedules Tab**:
   - View scheduled interviews
   - Schedule new interviews
   - Manage interview details

---

## ⚠️ Common Login Issues & Solutions

### Error: "Invalid credentials"
**Cause**: Wrong email or password
**Solution**: 
- Double-check email spelling
- Make sure you're using the correct password
- Try password reset if forgot password

### Error: "Email not verified"
**Cause**: You haven't verified your email yet
**Solution**: 
1. Check your email inbox
2. Click the verification link
3. Or use "Resend Verification" option
4. Wait for email and verify

### Error: "Company account is inactive"
**Cause**: Admin has deactivated your account
**Solution**: 
- Contact admin to reactivate
- Check your email for notifications

### Error: "No token found" / "Authentication failed"
**Cause**: Cookie not set properly
**Solution**: 
- Clear browser cookies
- Try logging in again
- Make sure `withCredentials: true` is set in requests

### Error: "Network Error" / "Connection Refused"
**Cause**: Backend server is not running
**Solution**: 
```bash
cd Backend
npm run dev
```
Make sure you see: `✅ database is connect successfully` and `✅ server is running on port 3000`

---

## 📝 Quick Test Account Creation

If you want to quickly test the login:

### Method 1: Register via UI
1. Go to: `http://localhost:5173/company/register`
2. Fill the form
3. Verify email (or manually verify in database)
4. Login at: `http://localhost:5173/company/login`

### Method 2: Create Directly in Database (For Testing)

Using MongoDB shell or Compass:

```javascript
// Connect to MongoDB
use your-database-name

// Create a test company (password: test123)
db.companies.insertOne({
  companyName: "Test Company",
  email: "test@company.com",
  password: "$2b$10$hashed_password_here", // Use bcrypt to hash "test123"
  emailVerification: {
    isVerified: true  // Set to true for testing
  },
  isActive: true,
  role: "company",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

**Note**: For password hashing, you can use:
```javascript
const bcrypt = require('bcryptjs');
const hashed = bcrypt.hashSync('test123', 10);
console.log(hashed);
```

---

## 🔄 Forgot Password?

Currently, there's no "Forgot Password" feature for companies. You'll need to:
- Remember your password
- Or contact admin to reset
- Or manually update in database (for development)

**Future Enhancement**: Add password reset functionality for companies.

---

## 📍 Login URL Routes

| Route | Description |
|-------|-------------|
| `/company/login` | Company login page |
| `/company/register` | Company registration page |
| `/company/dashboard` | Company dashboard (protected) |
| `/login` | Student login (different) |

---

## 🛠️ Development Setup Checklist

Before trying to login:

```bash
# Terminal 1: Backend
cd Backend
npm run dev
# Should see: ✅ database is connect successfully

# Terminal 2: Frontend
cd frontend
npm run dev
# Should see: VITE ready on http://localhost:5173
```

---

## ✨ Success Indicators

When login is successful:
- ✅ You see the Company Dashboard
- ✅ URL changes to: `http://localhost:5173/company/dashboard`
- ✅ You can see tabs: Jobs, Applications, Interview Schedules
- ✅ No error messages displayed

---

## 📞 Need Help?

**Common Questions:**

1. **Q: Where do I register?**
   - A: Go to `/company/register` or click "Register here" on login page

2. **Q: Why can't I login after registration?**
   - A: You need to verify your email first. Check your inbox.

3. **Q: Can I skip email verification for testing?**
   - A: Yes, manually set `emailVerification.isVerified = true` in database

4. **Q: How do I create a company account?**
   - A: Use the registration form at `/company/register`

---

## 🎉 You're All Set!

Once logged in, you can:
- Post jobs
- View applications
- Schedule interviews
- Manage your company profile

Happy hiring! 🚀

