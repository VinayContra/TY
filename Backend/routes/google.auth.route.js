const router = require('express').Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
    passport.authenticate('google', { failureRedirect: '/' }),
    (req, res) => {
        const token = jwt.sign(
            { id: req.user._id, email: req.user.googleInfo.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            maxAge: 60 * 60 * 1000
        });
        let redirectURL = 'http://localhost:5173/dashboard';

        // Check if user was newly created
        if (req.user.isNewlyCreated) {
            redirectURL = 'http://localhost:5173/student/info';
        } else {
            // ✅ Check if student/college/username fields are incomplete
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

    }
);

module.exports = router;
