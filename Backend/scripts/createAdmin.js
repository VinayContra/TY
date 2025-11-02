/**
 * Script to create/promote a user to admin role
 * Usage: node scripts/createAdmin.js <email>
 * Example: node scripts/createAdmin.js admin@example.com
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/student.user');

async function createAdmin(email) {
    try {
        // Connect to MongoDB (using same connection as the app)
        const dbUrl = process.env.DB_URL;
        if (!dbUrl) {
            console.error('❌ DB_URL environment variable is not set.');
            console.log('💡 Please set DB_URL in your .env file or provide MongoDB connection string.');
            process.exit(1);
        }
        
        await mongoose.connect(dbUrl);
        console.log('✅ Connected to MongoDB');

        // Find user by email (check all possible locations)
        let user = await User.findOne({ 'manualLogin.email': email });
        
        if (!user) {
            user = await User.findOne({ 'googleInfo.email': email });
        }
        
        if (!user) {
            user = await User.findOne({ email: email });
        }

        if (!user) {
            console.error(`❌ User with email "${email}" not found.`);
            console.log('💡 Tip: Make sure the user has registered first.');
            process.exit(1);
        }

        // Check if user is already admin
        if (user.role === 'admin') {
            console.log(`ℹ️  User with email "${email}" is already an admin.`);
            process.exit(0);
        }

        // Promote user to admin
        user.role = 'admin';
        await user.save();

        console.log(`✅ Successfully promoted user "${email}" to admin role!`);
        console.log(`📧 Email: ${email}`);
        console.log(`🆔 User ID: ${user._id}`);
        console.log(`👤 Role: ${user.role}`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 MongoDB connection closed');
    }
}

// Get email from command line arguments
const email = process.argv[2];

if (!email) {
    console.error('❌ Please provide an email address');
    console.log('Usage: node scripts/createAdmin.js <email>');
    console.log('Example: node scripts/createAdmin.js admin@example.com');
    process.exit(1);
}

// Validate email format (basic check)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
    console.error('❌ Invalid email format');
    process.exit(1);
}

createAdmin(email);

