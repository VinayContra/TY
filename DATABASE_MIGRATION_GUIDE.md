# Database Migration Guide

## Current Setup
- **Current Database**: MongoDB
- **ODM**: Mongoose
- **Connection File**: `Backend/database/db.js`
- **All Models**: Use Mongoose schemas

---

## Migration Options

### Option 1: PostgreSQL (Recommended for relational data)
- **ORM**: Sequelize or Prisma
- **Best for**: Complex relationships, ACID transactions
- **Connection String**: `postgresql://user:password@localhost:5432/dbname`

### Option 2: MySQL
- **ORM**: Sequelize or TypeORM
- **Best for**: Traditional relational data
- **Connection String**: `mysql://user:password@localhost:3306/dbname`

### Option 3: SQLite
- **ORM**: Sequelize or Prisma
- **Best for**: Development, simple projects
- **Connection String**: `sqlite:./database.sqlite`

### Option 4: Another MongoDB Instance
- **ODM**: Mongoose (same, just change connection string)
- **Best for**: Keep same structure, different server

---

## Step-by-Step Migration Process

### Step 1: Choose Your New Database

Which database do you want to use? Here are the options:

#### A. PostgreSQL (Most Popular for Production)
**Pros**: Strong ACID compliance, excellent for relational data, great performance
**Cons**: Requires separate installation

#### B. MySQL
**Pros**: Very popular, well-supported, good for traditional apps
**Cons**: Less flexible than PostgreSQL

#### C. SQLite
**Pros**: No server needed, file-based, easy setup
**Cons**: Not ideal for production with many concurrent users

#### D. MongoDB Atlas (Cloud MongoDB)
**Pros**: Keep same code, just change connection string
**Cons**: Requires internet connection

---

## Example Migration: PostgreSQL with Sequelize

### Step 1: Install Dependencies

```bash
cd Backend
npm uninstall mongoose
npm install sequelize pg pg-hstore
# For PostgreSQL driver
# OR for MySQL:
# npm install sequelize mysql2
```

### Step 2: Update Database Connection (`Backend/database/db.js`)

**For PostgreSQL:**
```javascript
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DB_URL, {
    dialect: 'postgres',
    logging: false, // Set to console.log to see SQL queries
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

async function connectToDb() {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connected successfully');
        
        // Sync all models (use carefully in production)
        // await sequelize.sync({ alter: true }); // Only for development
    } catch (error) {
        console.error('❌ Database connection error:', error);
    }
}

module.exports = { connectToDb, sequelize };
```

**For MySQL:**
```javascript
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DB_URL, {
    dialect: 'mysql',
    logging: false,
});

async function connectToDb() {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connected successfully');
    } catch (error) {
        console.error('❌ Database connection error:', error);
    }
}

module.exports = { connectToDb, sequelize };
```

### Step 3: Convert Models from Mongoose to Sequelize

**Example: User Model**

**Old (Mongoose) - `Backend/models/student.user.js`:**
```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    manualLogin: {
        name: { type: String, required: false },
        email: { type: String, required: false },
        password: { type: String, required: false },
    },
    // ...
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
```

**New (Sequelize) - `Backend/models/student.user.js`:**
```javascript
const { DataTypes } = require('sequelize');
const { sequelize } = require('../database/db');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    manualLoginName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'manual_login_name'
    },
    manualLoginEmail: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'manual_login_email'
    },
    manualLoginPassword: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'manual_login_password'
    },
    googleId: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'google_id'
    },
    googleEmail: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'google_email'
    },
    // ... other fields
    role: {
        type: DataTypes.ENUM('student', 'admin'),
        defaultValue: 'student'
    }
}, {
    tableName: 'users',
    timestamps: true,
    underscored: true
});

module.exports = User;
```

### Step 4: Update All Model Files

You'll need to convert:
- `Backend/models/student.user.js`
- `Backend/models/company.model.js`
- `Backend/models/job.model.js`
- `Backend/models/application.model.js`
- `Backend/models/interviewSchedule.model.js`
- `Backend/models/student.course.js`
- `Backend/models/student.certificate.js`
- `Backend/models/otp.model.js`

### Step 5: Update Routes to Use Sequelize

**Example Query Change:**

**Mongoose:**
```javascript
const user = await User.findOne({ 'manualLogin.email': email });
await User.findByIdAndUpdate(id, { $set: data });
```

**Sequelize:**
```javascript
const user = await User.findOne({ where: { manualLoginEmail: email } });
await User.update(data, { where: { id: id } });
```

### Step 6: Update .env File

**For PostgreSQL:**
```env
DB_URL=postgresql://username:password@localhost:5432/database_name
```

**For MySQL:**
```env
DB_URL=mysql://username:password@localhost:3306/database_name
```

**For SQLite:**
```env
DB_URL=sqlite:./database.sqlite
```

**For MongoDB Atlas (just changing server):**
```env
DB_URL=mongodb+srv://username:password@cluster.mongodb.net/database_name
```

---

## Alternative: Using Prisma (Modern ORM)

Prisma is easier to use and more type-safe. Here's how:

### Step 1: Install Prisma

```bash
cd Backend
npm install prisma @prisma/client
npx prisma init
```

### Step 2: Configure Prisma Schema (`Backend/prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // or "mysql" or "sqlite"
  url      = env("DB_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  password  String?
  name      String?
  role      String   @default("student")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Company {
  id          Int      @id @default(autoincrement())
  companyName String
  email       String   @unique
  password    String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ... other models
```

### Step 3: Generate Prisma Client

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Step 4: Update Database Connection

```javascript
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function connectToDb() {
    try {
        await prisma.$connect();
        console.log('✅ Database connected successfully');
    } catch (error) {
        console.error('❌ Database connection error:', error);
    }
}

module.exports = { connectToDb, prisma };
```

### Step 5: Update Models Usage

```javascript
// Old: const user = await User.findOne({ email });
// New:
const user = await prisma.user.findUnique({ where: { email } });
```

---

## Quick Option: Just Change MongoDB Connection String

If you want to use a **different MongoDB server** (like MongoDB Atlas), you only need to:

### Step 1: Update .env File

```env
# Local MongoDB
DB_URL=mongodb://localhost:27017/your-database-name

# OR MongoDB Atlas (Cloud)
DB_URL=mongodb+srv://username:password@cluster.mongodb.net/database_name
```

### Step 2: No Code Changes Needed!

All your Mongoose code will work the same way. Just update the connection string.

---

## Migration Checklist

- [ ] Decide which database to use
- [ ] Install new database driver/ORM
- [ ] Update `Backend/database/db.js`
- [ ] Convert all Mongoose models to new ORM
- [ ] Update all route files to use new ORM queries
- [ ] Update .env file with new connection string
- [ ] Create database schema/tables
- [ ] Test all endpoints
- [ ] Migrate existing data (if any)

---

## Which Database Should You Choose?

1. **Keep MongoDB but different server?** → Just change `DB_URL` in `.env`
2. **Want relational data with joins?** → PostgreSQL
3. **Simple project, no server needed?** → SQLite
4. **Familiar with MySQL?** → MySQL

---

## Need Help?

Tell me which database you want to use, and I can:
1. Create the updated connection file
2. Convert all your models
3. Update all route queries
4. Set up migration scripts

