// Script to manually verify a company email (for testing)
require('dotenv').config();
const mongoose = require('mongoose');
const Company = require('../models/company.model');

async function manuallyVerifyCompany(email) {
    try {
        const dbUrl = process.env.DB_URL;
        if (!dbUrl) {
            console.error('❌ DB_URL environment variable is not set.');
            process.exit(1);
        }
        
        await mongoose.connect(dbUrl);
        console.log('✅ Connected to MongoDB');
        
        const company = await Company.findOne({ email });
        
        if (!company) {
            console.error(`❌ Company with email "${email}" not found.`);
            process.exit(1);
        }
        
        if (company.emailVerification.isVerified) {
            console.log(`ℹ️  Company "${company.companyName}" email is already verified.`);
            process.exit(0);
        }
        
        // Manually verify
        company.emailVerification.isVerified = true;
        company.emailVerification.verificationToken = undefined;
        company.emailVerification.verificationTokenExpires = undefined;
        await company.save();
        
        console.log(`✅ Successfully verified email for company "${company.companyName}"`);
        console.log(`📧 Email: ${email}`);
        console.log(`🆔 Company ID: ${company._id}`);
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error verifying company:', error);
        process.exit(1);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 MongoDB connection closed');
    }
}

// Get email from command line arguments
const email = process.argv[2];

if (!email) {
    console.error('❌ Please provide an email address.');
    console.log('Usage: node manuallyVerifyCompany.js company@example.com');
    process.exit(1);
}

manuallyVerifyCompany(email);

