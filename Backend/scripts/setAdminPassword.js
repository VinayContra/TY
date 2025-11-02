/**
 * Script to set/update password for an admin user
 * Usage: node scripts/setAdminPassword.js <email> <password>
 * Example: node scripts/setAdminPassword.js admin@example.com newpassword123
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/student.user');

async function setAdminPassword(email, password) {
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
            console.log(`⚠️  User with email "${email}" not found. Creating new admin user...`);
            
            // Create new admin user
            const hashedPassword = await bcrypt.hash(password, 10);
            
            user = await User.create({
                manualLogin: {
                    email: email,
                    password: hashedPassword,
                },
                role: 'admin',
                emailVerification: {
                    isVerified: true, // Auto-verify admin emails
                },
            });
            
            console.log(`✅ Created new admin user with email "${email}"`);
        } else {
            console.log(`✅ Found existing user with email "${email}"`);
            
            // Update password
            const hashedPassword = await bcrypt.hash(password, 10);
            
            if (user.manualLogin) {
                user.manualLogin.password = hashedPassword;
            } else {
                // Create manualLogin if it doesn't exist
                user.manualLogin = {
                    email: email,
                    password: hashedPassword,
                };
            }
            
            // Ensure user is admin
            user.role = 'admin';
            
            // Auto-verify admin emails
            if (!user.emailVerification) {
                user.emailVerification = {
                    isVerified: true,
                };
            } else {
                user.emailVerification.isVerified = true;
            }
            
            await user.save();
            console.log(`✅ Updated password and admin status for user "${email}"`);
        }

        // Display user information
        console.log('\n📋 Admin User Information:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`🆔 User ID: ${user._id}`);
        console.log(`📧 Email: ${email}`);
        console.log(`👤 Role: ${user.role}`);
        console.log(`✅ Email Verified: ${user.emailVerification?.isVerified ? 'Yes' : 'No'}`);
        console.log(`🔐 Password: ${password} (hashed in database)`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('\n✅ SUCCESS: Admin user is ready!');
        console.log('🎉 You can now login at: /admin/login');
        console.log(`   Email: ${email}`);
        console.log(`   Password: ${password}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error setting admin password:', error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 MongoDB connection closed');
    }
}

// Get email and password from command line arguments
const email = process.argv[2];
const password = process.argv[3];

if (!email || !password) {
    console.error('❌ Please provide both email and password');
    console.log('Usage: node scripts/setAdminPassword.js <email> <password>');
    console.log('Example: node scripts/setAdminPassword.js admin@example.com mypassword123');
    process.exit(1);
}

// Validate email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
    console.error('❌ Invalid email format');
    process.exit(1);
}

// Validate password length
if (password.length < 6) {
    console.error('❌ Password must be at least 6 characters long');
    process.exit(1);
}

setAdminPassword(email, password);

