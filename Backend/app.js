const dotenv = require("dotenv");
dotenv.config();

const express = require('express');
const app = express();
const cors = require("cors");
const session = require('express-session');
const passport = require('passport');
const authRoutes = require("./routes/student.auth.route");
const setupPassport = require('./setup/passport.setup.js');

// ---------- Middleware ----------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(session({
    secret: process.env.SESSION_SECRET || 'keyboard cat',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 1000
    }
}));

// Passport setup
app.use(passport.initialize());
app.use(passport.session());
setupPassport();  // call the setup function

// ---------- Routes ----------
app.get('/', (req, res) => res.send("Hello world"));
app.use('/auth', authRoutes);

module.exports = app;
