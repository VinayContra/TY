const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/student.user');
const mailService = require("./mail.services");

module.exports = function setupPassport() {
    // Serialize user into session
    passport.serializeUser((user, done) => done(null, user._id));

    // Deserialize user from session
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            done(null, user);
        } catch (err) {
            done(err, null);
        }
    });

    // Google OAuth strategy
    passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL
    }, async (accessToken, refreshToken, profile, done) => {
        try {
            let user = await User.findOne({ 'googleInfo.googleId': profile.id });

            if (!user) {
                user = await User.create({
                    email: "",
                    name: "",
                    password: "",
                    googleInfo: {
                        googleId: profile.id,
                        email: profile.emails[0].value
                    },
                    usernameInfo: {
                        username: ''
                    },
                    studentInfo: {
                        contactedEmail: '',
                        name: profile.displayName || '',
                        mobile: '',
                        address: '',
                        collegeName: '',
                        grNumber: '',
                        collegeAddress: '',
                        city: '',
                        semester: '',
                        branch: ''
                    }
                });
                user.save();
                const userEmail = profile.emails[0].value;
                setTimeout(() => {
                    mailService.welcomeEmail(userEmail)
                        .then(() => console.log(`✅ Welcome email sent to ${userEmail}`))
                        .catch(err => console.error(`❌ Failed to send welcome email to ${userEmail}:`, err));
                }, 10 * 60 * 1000);

                user.isNewlyCreated = true;
            } else {
                user.isNewlyCreated = false;
            }

            return done(null, user);

        } catch (err) {
            return done(err, null);
        }
    }));
};
