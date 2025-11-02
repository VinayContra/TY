# Troubleshooting "Server Error" During Sign Up

## Common Causes & Solutions

### 1. Check Your Backend Terminal
**First step**: Look at your backend terminal where `npm run dev` is running. You should see detailed error messages there.

### 2. Missing Environment Variables

Check your `.env` file in `Backend` folder. It should have:

```env
DB_URL=mongodb://localhost:27017/your-database-name
JWT_SECRET=your-secret-key-here
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
Frontend_Url=http://localhost:5173
```

**Missing variables will cause:**
- `DB_URL` missing → Database connection fails
- `JWT_SECRET` missing → Token generation fails
- `EMAIL_USER` or `EMAIL_PASS` missing → Email sending disabled (but registration should still work)

### 3. MongoDB Not Running

**Check if MongoDB is running:**
- Windows: Check Task Manager for `mongod.exe`
- Or try to connect: `mongosh` or `mongo`

**Start MongoDB if not running:**
```bash
# Windows (if installed as service)
net start MongoDB

# Or manually
mongod
```

### 4. Database Connection Issues

**Check your DB_URL:**
- Make sure it's correct: `mongodb://localhost:27017/your-database-name`
- Or: `mongodb://127.0.0.1:27017/your-database-name`

**Test connection:**
```bash
cd project-01/Backend
node -e "require('dotenv').config(); const mongoose = require('mongoose'); mongoose.connect(process.env.DB_URL).then(() => { console.log('✅ Connected'); process.exit(0); }).catch(err => { console.error('❌ Error:', err.message); process.exit(1); });"
```

### 5. Email Configuration Issues

**If EMAIL_USER or EMAIL_PASS are missing:**
- Registration will still work, but verification email won't be sent
- You'll see warnings in the backend terminal
- User can still register and login (after manually verifying email in database)

**If email credentials are wrong:**
- Registration will succeed (emails are non-blocking now)
- Check backend terminal for email errors
- User can use "Resend Verification Email" later

### 6. Port Conflicts

**If port 3000 is already in use:**
- Change port in `server.js` or kill the process
- Check: `netstat -ano | findstr :3000` (Windows)

### 7. Check Backend Console Output

When you try to register, check your backend terminal for:

**Good signs:**
```
✅ Verification email sent to user@example.com
User registered successfully
```

**Error signs:**
```
❌ Failed to send email: ...
Database error: ...
Error creating user: ...
```

### 8. Browser Console

Open browser console (F12) and check:
- Network tab → Look at the `/api/register` request
- Check the response → Should show detailed error message
- Check Console tab for JavaScript errors

### 9. Quick Diagnostic Script

Run this to check your setup:

```bash
cd project-01/Backend
node -e "
require('dotenv').config();
console.log('Environment Check:');
console.log('DB_URL:', process.env.DB_URL ? '✅ Set' : '❌ Missing');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '✅ Set' : '❌ Missing');
console.log('EMAIL_USER:', process.env.EMAIL_USER ? '✅ Set' : '❌ Missing');
console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '✅ Set' : '❌ Missing');
"
```

## Most Common Issue

**90% of the time**, the issue is one of these:

1. **MongoDB not running** → Start MongoDB
2. **Wrong DB_URL** → Check your `.env` file
3. **Missing .env file** → Create one with required variables
4. **Backend not restarted after .env changes** → Restart backend server

## Next Steps

1. **Check backend terminal** for specific error message
2. **Share the error** you see there
3. **Check MongoDB** is running
4. **Verify .env** file has all required variables

If you see a specific error message, share it and I can help you fix it!


