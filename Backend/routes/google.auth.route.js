const router = require('express').Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
const frontenURL = process.env.Frontend_Url;
router.get('/google/callback',
    passport.authenticate('google', { failureRedirect: '/' }),
    (req, res) => {
        try {
            // ✅ Generate JWT
            const token = jwt.sign(
                { email: req.user.googleInfo.email },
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
            let redirectURL = `${frontenURL}/dashboard`;
            if (req.isNewlyCreated) {
                redirectURL = `${frontenURL}/student/info`;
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
                    redirectURL = `${frontenURL}/student/info`;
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
