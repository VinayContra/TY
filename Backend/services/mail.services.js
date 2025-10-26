const nodemailer = require("nodemailer");


async function sendMail(to, message) {
    try {
        // Create transporter with Gmail + App Password
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
        // console.log(transporter);
        // Define mail options
        const mailOptions = {
            from: `"HiredIn" <${process.env.EMAIL_USER}>`,
            to,
            subject: message.subject || "No Subject",
            html: message.html || message.text || "",
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        // console.log("✅ Email sent:", info);
        return info;
    } catch (err) {
        console.error("❌ Failed to send email:", err);
        throw err;
    }
}


async function welcomeEmail(to) {
    const message = {
        subject: "Welcome to LearnPath – Your Journey to Growth Starts Here!",
        html: `
  <div style="font-family: Arial, sans-serif; background-color:#f9fafb; padding:30px;">
    <div style="max-width:600px; margin:auto; background:white; border-radius:10px; padding:25px; box-shadow:0 2px 6px rgba(0,0,0,0.1);">
      <h2 style="color:#2a6ef7; text-align:center;">Welcome to LearnPath 🎓</h2>
      <p>Hi there,</p>
      <p>We’re thrilled to have you join our community of learners! At <strong>LearnPath</strong>, we believe that every student deserves the right guidance and resources to build a successful future.</p>

      <p>Here’s what you can do next:</p>
      <ul>
        <li>📘 Explore our courses designed to boost your skills and confidence.</li>
        <li>🎯 Get personalized learning paths based on your interests.</li>
        <li>🌱 Stay updated with career insights, mentorship tips, and learning challenges.</li>
      </ul>

      <div style="text-align:center; margin:25px 0;">
        <a href="http://localhost:5173/dashboard"
           style="background:#2a6ef7; color:white; text-decoration:none; padding:12px 24px; border-radius:8px; display:inline-block;">
           Start Learning
        </a>
      </div>

      <p>We’re here to help you every step of the way. If you have any questions, feel free to reply to this email or contact our support team.</p>

      <p style="margin-top:25px; font-size:14px; color:#555;">
        With warm regards,<br>
        <strong>The LearnPath Team</strong><br>
        <a href="https://www.learnpath.com" style="color:#2a6ef7; text-decoration:none;">www.learnpath.com</a>
      </p>
    </div>

    <p style="text-align:center; font-size:12px; color:#999; margin-top:20px;">
      You’re receiving this email because you joined LearnPath to explore courses and student resources.<br>
      © ${new Date().getFullYear()} LearnPath. All rights reserved.
    </p>
  </div>
  `,
        text: `
Welcome to LearnPath!

We’re thrilled to have you join our community of learners. 
Explore our courses, discover personalized learning paths, and take the next step toward your goals.

Start learning: http://localhost:5173/dashboard

If you didn’t sign up for LearnPath, you can safely ignore this message.

– The LearnPath Team
www.learnpath.com
  `,
    };



    // Call sendMail
    return sendMail(to, message);
}

module.exports = { sendMail, welcomeEmail };
