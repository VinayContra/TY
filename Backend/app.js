const dotenv = require("dotenv");
dotenv.config();

const express = require('express');
const app = express();
const cors = require("cors");
const session = require('express-session');
const passport = require('passport');
const authRoutes = require("./routes/google.auth.route.js");
const setupPassport = require('./services/passport.services.js');
const profileRoute = require('./routes/student.auth.route.js');
const studentRoute = require("./routes/student.route.js");
const cookieParser = require('cookie-parser');
const mailService = require("./services/mail.services.js")
const fileRoutes = require("./routes/file.save.route.js");
const phaseRoutes = require("./routes/student.course.js");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use(cors({
    origin: process.env.Frontend_Url || "http://localhost:5173", // only one origin key
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
}));

app.use("/uploads", express.static("uploads"));
app.use(cookieParser());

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


app.use(passport.initialize());
app.use(passport.session());
setupPassport();


app.get('/', async (req, res) => {
    res.redirect(`${process.env.Frontend_Url}`)
});
app.use('/auth', authRoutes);
app.use("/api", profileRoute)
app.use("/student", studentRoute);
app.use("/api/files", fileRoutes);
app.use("/api/phases", phaseRoutes);


module.exports = app;
