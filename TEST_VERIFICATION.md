# Test Verification - Quick Guide

## 🚀 FASTEST SOLUTION: Manual Verification

If verification link isn't working, manually verify your company:

### Step 1: Run Manual Verification Script

```bash
cd Backend
node scripts/manuallyVerifyCompany.js your-company-email@example.com
```

**Example:**
```bash
cd Backend
node scripts/manuallyVerifyCompany.js test@company.com
```

**Output:**
```
✅ Connected to MongoDB
✅ Successfully verified email for company "Test Company"
📧 Email: test@company.com
```

### Step 2: Login Immediately

Now you can login at:
```
http://localhost:5173/company/login
```

---

## 🔍 Debug Verification Link

### Step 1: Check Backend Logs

1. **Open backend terminal** (where `npm run dev` is running)
2. **Click verification link** from email
3. **Look for these logs:**

**Expected logs:**
```
🔍 Verifying company email with token: eyJhbGci...
✅ Token decoded successfully: your@email.com
✅ Company found: Your Company Name
📋 Stored token: eyJhbGci...
📋 Received token: eyJhbGci...
✅ Email verified successfully for: your@email.com
```

**If you see errors:**
```
❌ JWT verification error: ...
❌ Company not found for email: ...
❌ Token mismatch!
```

**Copy and share these errors!**

### Step 2: Check Browser Console

1. **Open browser DevTools** (Press F12)
2. **Go to Console tab**
3. **Click verification link**
4. **Look for:**

**Expected logs:**
```
🔍 CompanyVerifyEmail mounted, token: eyJhbGci...
✅ Token found, calling handleVerifyToken
🔍 Verifying token: eyJhbGci...
✅ Verification response: {message: "...", verified: true}
```

**If you see errors:**
```
❌ Verification error: ...
Response status: 400
Response data: {message: "..."}
```

**Copy and share these errors!**

### Step 3: Check Network Tab

1. **Open browser DevTools** (Press F12)
2. **Go to Network tab**
3. **Click verification link**
4. **Find request to:** `/api/company/auth/verify-email`
5. **Check:**
   - **Status code:** Should be 200 (success) or 400/404 (error)
   - **Response:** Click the request and see the response

---

## 🐛 Common Issues & Quick Fixes

### Issue 1: "Company not found"

**Fix:** Use manual verification script
```bash
node scripts/manuallyVerifyCompany.js your-email@company.com
```

### Issue 2: "Token mismatch"

**Fix:** The token in URL doesn't match database. Try:
1. Use manual verification script
2. Or resend verification email
3. Or register again

### Issue 3: "Invalid verification token"

**Fix:** Token is malformed. Try:
1. Use manual verification script
2. Copy entire token from email URL
3. Make sure no spaces or line breaks

### Issue 4: No logs at all

**Problem:** API isn't being called

**Fix:**
1. Check if frontend server is running
2. Check if backend server is running
3. Check CORS settings
4. Check network tab for failed requests

---

## 📋 Test Checklist

- [ ] Backend server running (`npm run dev` in Backend folder)
- [ ] Frontend server running (`npm run dev` in frontend folder)
- [ ] MongoDB connected (check backend console for "✅ database is connect successfully")
- [ ] Company registered (check database)
- [ ] Verification email received
- [ ] Click verification link
- [ ] Check backend console for logs
- [ ] Check browser console for errors
- [ ] If not working, use manual verification script

---

## 🎯 Quick Test Script

I've created `Backend/scripts/manuallyVerifyCompany.js` for you.

**Just run:**
```bash
cd Backend
node scripts/manuallyVerifyCompany.js YOUR_EMAIL_HERE
```

**Then login works immediately!**

---

## 📞 Tell Me:

1. **What error do you see?** (Copy exact error message)
2. **What appears in backend console?** (Copy the logs)
3. **What appears in browser console?** (Press F12, check console)
4. **Did manual verification work?** (Try the script above)

Share these details and I'll fix it! 🔧

