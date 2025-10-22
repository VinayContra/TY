const router = require('express').Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
    passport.authenticate('google', { failureRedirect: '/' }),
    (req, res) => {
        try {
            // ✅ Generate JWT
            const token = jwt.sign(
                { id: req.user._id, email: req.user.googleInfo.email },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            // ✅ Set cookie
            res.cookie('token', token, {
                httpOnly: true,
                secure: false, // ⚠️ Set to true in production with HTTPS
                maxAge: 60 * 60 * 1000,
            });

            // ✅ Redirect to frontend after successful login
            const redirectURL = 'http://localhost:5173/dashboard';
            if (req.isNewlyCreated) {
                redirectURL = 'http://localhost:5173/student/info';
            }
            else {
                const { studentInfo, usernameInfo } = req.user;

                const isStudentInfoIncomplete =
                    !studentInfo ||
                    !studentInfo.name ||
                    !studentInfo.collegeName ||
                    !studentInfo.semester ||
                    !studentInfo.branch;

                const isUsernameEmpty = !usernameInfo || !usernameInfo.username;

                if (isStudentInfoIncomplete || isUsernameEmpty) {
                    redirectURL = 'http://localhost:5173/student/info';
                }
            }
            res.redirect(redirectURL);

        } catch (err) {
            console.error('❌ Google callback error:', err);
            res.status(500).send('Internal Server Error during Google authentication');
        }

    }
);

module.exports = router;
