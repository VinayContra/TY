# Email Verification Debugging Guide

## ✅ What I Fixed

I've added **detailed logging** to help identify the issue. Now when you click the verification link, check your **backend console** for these messages:

### Backend Console Logs:

1. **🔍 Verifying company email with token:** - Shows token is received
2. **✅ Token decoded successfully:** - Shows email from token
3. **✅ Company found:** - Shows company was found
4. **📋 Stored token vs Received token** - Shows if tokens match
5. **✅ Email verified successfully** - Success message
6. **❌ Error messages** - Shows what went wrong

---

## 🔍 How to Debug

### Step 1: Check Backend Console

When you click the verification link, watch your backend terminal. You should see logs like:

```
🔍 Verifying company email with token: eyJhbGciOiJIUzI1NiIsInR...
✅ Token decoded successfully: company@example.com
✅ Company found: Test Company
📋 Stored token: eyJhbGciOiJIUzI1NiIsInR...
📋 Received token: eyJhbGciOiJIUzI1NiIsInR...
✅ Email verified successfully for: company@example.com
```

### Step 2: Check for Errors

If you see errors like:

- **❌ JWT verification error** - Token is invalid or expired
- **❌ Company not found** - Email doesn't match
- **❌ Token mismatch** - Token in database doesn't match URL token
- **❌ Token expired** - Token is past expiration time

---

## 🐛 Common Issues & Solutions

### Issue 1: "Token mismatch"

**Problem**: Token in URL doesn't match token in database

**Possible Causes:**
- Token got URL-encoded twice
- Token was truncated in email
- Special characters in token

**Solution:**
- I've added `decodeURIComponent()` to handle URL encoding
- Check if tokens match in console logs

### Issue 2: "Company not found"

**Problem**: Email from token doesn't match any company

**Solution:**
- Verify the email in the token matches the registered email
- Check if company was actually created in database

### Issue 3: "Invalid verification token"

**Problem**: JWT token is malformed or wrong secret

**Solution:**
- Check if `JWT_SECRET` in `.env` matches what was used to create token
- Token might have expired (24 hours)

### Issue 4: "Token expired"

**Problem**: Verification link was clicked after 24 hours

**Solution:**
- Use "Resend Verification" option
- Register again if needed

---

## 🧪 Testing Steps

1. **Register a new company**
   ```
   POST /api/company/auth/register
   Email: test@company.com
   ```

2. **Check email for verification link**
   - Copy the full link from email
   - Link should be: `http://localhost:5173/company/verify-email?token=XXXXX`

3. **Click the link or paste in browser**
   - Watch backend console for logs
   - Watch browser console for errors

4. **Check what happens:**
   - ✅ Success → Redirects to login
   - ❌ Error → Check error message and console logs

---

## 📋 Manual Verification (For Testing)

If email verification keeps failing, you can manually verify in MongoDB:

### Using MongoDB Compass or mongo shell:

```javascript
// Connect to your database
use your-database-name

// Find the company
db.companies.findOne({ email: "your-company@email.com" })

// Manually verify
db.companies.updateOne(
  { email: "your-company@email.com" },
  { 
    $set: { 
      "emailVerification.isVerified": true,
      "emailVerification.verificationToken": null,
      "emailVerification.verificationTokenExpires": null
    } 
  }
)
```

---

## 🔧 What to Check Now

### 1. Backend Console Logs
- Open your backend terminal where `npm run dev` is running
- Click verification link
- Copy and paste the logs here so I can see what's happening

### 2. Browser Console
- Open browser DevTools (F12)
- Go to Console tab
- Click verification link
- Check for any JavaScript errors

### 3. Network Tab
- Open browser DevTools → Network tab
- Click verification link
- Find the request to `/api/company/auth/verify-email`
- Check the response status and data

---

## 💡 Quick Fix: Test Directly

Try verifying with a direct API call:

1. Get the token from the email URL
2. Test in browser console or Postman:
   ```javascript
   // In browser console on your site:
   fetch('http://localhost:3000/api/company/auth/verify-email?token=YOUR_TOKEN_HERE')
     .then(r => r.json())
     .then(console.log)
     .catch(console.error)
   ```

---

## 📞 Next Steps

1. **Try the verification link again**
2. **Check backend console logs** - Copy the error messages
3. **Share the logs with me** so I can identify the exact issue

The logs will tell us exactly what's going wrong! 🔍

