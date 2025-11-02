# Quick Verification Fix - Step by Step

## ⚠️ If Verification Link Is Not Working

### Method 1: Manual Verification (FASTEST - For Testing)

Run this command to manually verify your company:

```bash
cd Backend
node scripts/manuallyVerifyCompany.js your-company@email.com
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

Then you can **login directly** without clicking the verification link!

---

### Method 2: Check Backend Console Logs

1. **Start your backend**:
   ```bash
   cd Backend
   npm run dev
   ```

2. **Click the verification link** from email

3. **Check backend console** - you should see:
   ```
   🔍 Verifying company email with token: eyJ...
   ✅ Token decoded successfully: your@email.com
   ✅ Company found: Your Company Name
   📋 Stored token: eyJ...
   📋 Received token: eyJ...
   ```

4. **If you see errors**, copy them and share with me

---

### Method 3: Test Direct API Call

1. **Get the token** from the email URL:
   ```
   http://localhost:5173/company/verify-email?token=YOUR_TOKEN_HERE
   ```

2. **Test in browser console** or Postman:
   ```javascript
   // In browser console (on your site)
   fetch('http://localhost:3000/api/company/auth/verify-email?token=YOUR_TOKEN_HERE')
     .then(r => r.json())
     .then(console.log)
     .catch(console.error)
   ```

3. **Check the response** - it should say:
   ```json
   {
     "message": "Email verified successfully",
     "verified": true
   }
   ```

---

### Method 4: Check What's Actually Stored in Database

Use MongoDB Compass or mongo shell:

```javascript
// Find your company
db.companies.findOne({ email: "your-email@example.com" })

// Check these fields:
// - emailVerification.isVerified (should be false)
// - emailVerification.verificationToken (should have a token)
// - emailVerification.verificationTokenExpires (should have a date)

// Manually verify:
db.companies.updateOne(
  { email: "your-email@example.com" },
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

## 🔍 Most Common Issues

### Issue 1: Token Not Matching

**Symptoms:**
- Backend logs show "❌ Token mismatch!"
- Verification fails

**Fix:**
- The token in the URL might be different from what's stored
- Try resending verification email
- Or use manual verification script

### Issue 2: Email Not Found

**Symptoms:**
- Backend logs show "❌ Company not found"
- Verification fails

**Fix:**
- Make sure you're using the exact email you registered with
- Check database if company exists

### Issue 3: Token Expired

**Symptoms:**
- Backend logs show "❌ Token expired"
- Verification fails

**Fix:**
- Request new verification email
- Or use manual verification script

### Issue 4: Frontend Not Calling API

**Symptoms:**
- Clicking link doesn't do anything
- No backend logs appear

**Fix:**
- Check browser console for errors
- Make sure frontend server is running
- Check network tab for API call

---

## 🚀 Quick Workaround: Skip Verification for Testing

If you just want to test the dashboard, use manual verification:

```bash
cd Backend
node scripts/manuallyVerifyCompany.js your-email@company.com
```

Then login works immediately!

---

## 📝 Tell Me What Happens

When you click the verification link, tell me:

1. **What do you see on the screen?**
   - Success message?
   - Error message?
   - Loading forever?

2. **What appears in backend console?**
   - Copy all the logs
   - Especially error messages

3. **What appears in browser console?** (F12 → Console)
   - Any JavaScript errors?
   - Network errors?

This will help me fix the exact issue!

