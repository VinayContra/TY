const jwt = require('jsonwebtoken');
const Company = require('../models/company.model');

const verifyCompany = async (req, res, next) => {
    try {
        const token = req.cookies.companyToken || req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({ message: 'No token provided. Access denied.' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        
        const company = await Company.findById(decoded.id);
        
        if (!company) {
            return res.status(404).json({ message: 'Company not found.' });
        }

        if (!company.emailVerification.isVerified) {
            return res.status(403).json({ message: 'Email not verified. Please verify your email first.' });
        }

        if (!company.isActive) {
            return res.status(403).json({ message: 'Company account is inactive.' });
        }

        req.company = company;
        next();
    } catch (error) {
        console.error('Company authentication error:', error);
        res.status(401).json({ message: 'Invalid token. Access denied.' });
    }
};

module.exports = verifyCompany;

