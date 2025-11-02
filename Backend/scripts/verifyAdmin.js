/**
 * Script to verify if a user is an admin
 * Usage: node scripts/verifyAdmin.js <email>
 * Example: node scripts/verifyAdmin.js admin@example.com
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/student.user');

async function verifyAdmin(email) {
    try {
        // Connect to MongoDB
        const dbUrl = process.env.DB_URL;
        if (!dbUrl) {
            console.error('❌ DB_URL environment variable is not set.');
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
            process.exit(1);
        }

        // Display user information
        console.log('\n📋 User Information:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`🆔 User ID: ${user._id}`);
        console.log(`📧 Email: ${email}`);
        console.log(`👤 Role: ${user.role || 'student'}`);
        console.log(`✅ Email Verified: ${user.emailVerification?.isVerified ? 'Yes' : 'No'}`);
        
        if (user.role === 'admin') {
            console.log('\n✅ SUCCESS: User is an ADMIN!');
            console.log('🎉 You can now access the admin dashboard at: /admin/dashboard');
        } else {
            console.log('\n❌ User is NOT an admin. Current role:', user.role || 'student');
            console.log('💡 To promote this user to admin, run:');
            console.log(`   node scripts/createAdmin.js ${email}`);
        }
        
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error verifying admin:', error);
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
    console.log('Usage: node scripts/verifyAdmin.js <email>');
    console.log('Example: node scripts/verifyAdmin.js admin@example.com');
    process.exit(1);
}

// Validate email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
    console.error('❌ Invalid email format');
    process.exit(1);
}

verifyAdmin(email);

