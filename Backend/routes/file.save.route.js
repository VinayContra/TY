const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const Certificate = require("../models/student.certificate");
const verifyUser = require("../middleware/authMiddleware");


const router = express.Router();

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Multer storage setup
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage });

// POST /api/files/upload
router.post("/upload", upload.single("file"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const filePath = `/uploads/${req.file.filename}`;
        console.log("request on the file uploded");
        res.json({
            message: "File uploaded successfully!",
            filePath,
        });
    } catch (err) {
        console.error("File upload error:", err);
        res.status(500).json({ message: "Upload failed" });
    }
});



// ✅ Add Certificate Route
router.post("/certificate/add", verifyUser, async (req, res) => {
    try {
        const { certificateName, filePath } = req.body;

        if (!certificateName || !filePath) {
            return res.status(400).json({ message: "Certificate name and file path are required" });
        }

        const newCert = new Certificate({
            userId: req.user._id, // ✅ taken from JWT middleware
            certificateName,
            filePath,
        });

        await newCert.save();

        res.status(201).json({
            message: "Certificate saved successfully!",
            certificate: newCert,
        });
    } catch (error) {
        console.error("Error saving certificate:", error);
        res.status(500).json({ message: "Server error", error });
    }
});

router.get('/certificate/all', verifyUser, async (req, res) => {
    try {
        // req.user is available from verifyUser middleware
        const userId = req.user._id;
        // console.log(userId);
        // find all certificates uploaded by this user
        const certificates = await Certificate.find({ userId: userId })
            .sort({ uploadedAt: -1 }); // newest first
        console.log(certificates);

        if (!certificates.length) {
            return res.status(200).json({
                message: "No certificates found for this user.",
                certificates: [],
            });
        }

        res.status(200).json({
            message: "Certificates fetched successfully!",
            certificates,
        });
    } catch (error) {
        console.error("Error fetching certificates:", error);
        res.status(500).json({ message: "Server error while fetching certificates" });
    }
});

router.delete("/certificate/:id", verifyUser, async (req, res) => {
    try {
        const cert = await Certificate.findById(req.params.id);
        if (!cert) return res.status(404).json({ message: "Certificate not found" });

        // Optional: delete physical file
        const filePath = path.join(process.cwd(), cert.filePath);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

        await cert.deleteOne();
        res.json({ message: "Certificate deleted successfully" });
    } catch (error) {
        console.error("Error deleting certificate:", error);
        res.status(500).json({ message: "Failed to delete certificate" });
    }
});

module.exports = router;
