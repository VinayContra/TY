const express = require("express");
const Route = express.Router();
const verifyUser = require("../middleware/authMiddleware");
const User = require("../models/student.user");

Route.put("/findAndUpdate", verifyUser, async (req, res) => {
    try {
        const student = req.user;

        // Merge incoming body into the student document
        // You can structure it to update nested objects properly
        console.log("findandupdate call");
        const updateData = {
            usernameInfo: { username: req.body.username || student.usernameInfo.username },
            studentInfo: {
                name: req.body.firstName && req.body.lastName ? `${req.body.firstName} ${req.body.lastName}` : student.studentInfo.name,
                contactedEmail: req.body.contactedEmail || student.studentInfo.contactedEmail,
                mobile: req.body.mobile || student.studentInfo.mobile,
                address: req.body.address || student.studentInfo.address,
                collegeName: req.body.collegeName || student.studentInfo.collegeName,
                grNumber: req.body.grNumber || student.studentInfo.grNumber,
                collegeAddress: req.body.collegeAddress || student.studentInfo.collegeAddress,
                city: req.body.city || student.studentInfo.city,
                semester: req.body.semester || student.studentInfo.semester,
                branch: req.body.branch || student.studentInfo.branch,
            },
        };
        // console.log("data updated in backend", updateData);
        // Update in database
        const updatedStudent = await User.findByIdAndUpdate(
            student._id,
            { $set: updateData },
            { new: true, select: "-password" }
        );

        res.json(updatedStudent);
    } catch (err) {
        console.error("Update error:", err);
        res.status(500).json({ message: "Failed to update student" });
    }
});

Route.post("/uniqUserName", async (req, res) => {
    let { username } = req.body;
    console.log("username route hit")
    // console.log(username);
    const student = await User.findOne({ 'usernameInfo.username': username });

    if (!student) {
        // console.log("username not exist")
        res.status(200).json("userName not found");
    }
    else {
        // console.log("username exist")
        res.status(400).json({ success: false, message: "user name is already exist" });
    };

})


module.exports = Route;