# MongoDB Connection Guide

## Quick Setup - Change Database Connection

Since you're keeping MongoDB, you only need to update the connection string in your `.env` file!

---

## Step 1: Create/Update .env File

Create a `.env` file in the `Backend` folder (if it doesn't exist) with:

```env
DB_URL=your-mongodb-connection-string-here
JWT_SECRET=your-secret-key-here
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
Frontend_Url=http://localhost:5173
```

---

## Step 2: Choose Your MongoDB Connection String Format

### Option A: Local MongoDB
```env
DB_URL=mongodb://localhost:27017/your-database-name
```

**Examples:**
- `mongodb://localhost:27017/placement-portal`
- `mongodb://127.0.0.1:27017/student-lms`
- `mongodb://localhost:27017/company-hiring`

### Option B: MongoDB with Authentication
```env
DB_URL=mongodb://username:password@localhost:27017/your-database-name
```

**Example:**
```env
DB_URL=mongodb://admin:MyPassword123@localhost:27017/placement-portal
```

### Option C: MongoDB Atlas (Cloud)
```env
DB_URL=mongodb+srv://username:password@cluster-name.mongodb.net/database-name?retryWrites=true&w=majority
```

**How to get MongoDB Atlas connection string:**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Replace `<password>` with your actual password

**Example:**
```env
DB_URL=mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/placement-portal?retryWrites=true&w=majority
```

### Option D: MongoDB on Different Server/IP
```env
DB_URL=mongodb://username:password@192.168.1.100:27017/database-name
```

**Example:**
```env
DB_URL=mongodb://admin:password123@192.168.1.100:27017/placement-portal
```

### Option E: MongoDB with Replica Set
```env
DB_URL=mongodb://host1:27017,host2:27017,host3:27017/database-name?replicaSet=myReplicaSet
```

---

## Step 3: Update Your .env File

1. Navigate to `Backend` folder
2. Create or edit `.env` file
3. Add/Update `DB_URL` with your connection string

**Example .env file:**
```env
# Database Connection
DB_URL=mongodb://localhost:27017/placement-portal

# JWT Secret (generate a random string)
JWT_SECRET=my-super-secret-jwt-key-change-this-in-production

# Email Configuration (for sending emails)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password

# Frontend URL
Frontend_Url=http://localhost:5173
```

---

## Step 4: Test Your Connection

### Method 1: Run Your Backend Server
```bash
cd Backend
npm run dev
```

You should see:
```
✅ database is connect successfully
✅ server is running on port 3000
```

### Method 2: Test Connection Manually
```bash
cd Backend
node -e "require('dotenv').config(); const mongoose = require('mongoose'); mongoose.connect(process.env.DB_URL).then(() => { console.log('✅ Connected to MongoDB'); process.exit(0); }).catch(err => { console.error('❌ Error:', err.message); process.exit(1); });"
```

---

## Common Connection String Formats

| Type | Format |
|------|--------|
| **Local (No Auth)** | `mongodb://localhost:27017/dbname` |
| **Local (With Auth)** | `mongodb://user:pass@localhost:27017/dbname` |
| **Atlas (Cloud)** | `mongodb+srv://user:pass@cluster.mongodb.net/dbname` |
| **Remote Server** | `mongodb://user:pass@remote-ip:27017/dbname` |
| **Replica Set** | `mongodb://host1:27017,host2:27017/dbname?replicaSet=name` |

---

## Troubleshooting

### Error: "ECONNREFUSED"
**Solution**: MongoDB server is not running or wrong host/port
- Check if MongoDB is running: `mongosh` or check services
- Verify the host and port in your connection string

### Error: "Authentication failed"
**Solution**: Wrong username or password
- Double-check your credentials in the connection string
- Make sure username and password are URL-encoded (replace spaces with %20)

### Error: "Timeout"
**Solution**: Cannot reach MongoDB server
- Check firewall settings
- Verify network connectivity
- For Atlas: Check IP whitelist in Atlas dashboard

### Error: "Invalid connection string"
**Solution**: Format is incorrect
- Make sure there are no extra spaces
- Check for special characters that need encoding
- Verify the connection string format matches the examples above

---

## Security Tips

1. **Never commit .env file to Git**
   - Add `.env` to `.gitignore`
   - Use `.env.example` as a template

2. **Use strong passwords**
   - For MongoDB users
   - For JWT_SECRET (use a long random string)

3. **For Production:**
   - Use MongoDB Atlas with IP whitelisting
   - Enable authentication
   - Use environment variables (not hardcoded strings)

---

## Quick Reference

**Your current setup uses:**
- File: `Backend/database/db.js`
- Reads from: `process.env.DB_URL`
- No code changes needed - just update `.env` file!

**All your models will work automatically:**
- User model ✅
- Company model ✅
- Job model ✅
- Application model ✅
- InterviewSchedule model ✅
- All other models ✅

---

## Next Steps

1. ✅ Create `.env` file in `Backend` folder
2. ✅ Add your `DB_URL` connection string
3. ✅ Add other required environment variables
4. ✅ Test the connection
5. ✅ Start your server!

That's it! No code changes needed. 🎉

