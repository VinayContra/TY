const nodemailer = require("nodemailer");


async function sendMail(to, message) {
    try {
        // Check if email credentials are configured
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.warn("⚠️ Email credentials not configured. Email sending is disabled.");
            console.warn("   Set EMAIL_USER and EMAIL_PASS in your .env file to enable email sending.");
            return { messageId: 'disabled', accepted: [to] }; // Return fake success so registration doesn't fail
        }

        // Create transporter with Gmail + App Password
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
        
        // Define mail options
        const mailOptions = {
            from: `"LearnPath" <${process.env.EMAIL_USER}>`,
            to,
            subject: message.subject || "No Subject",
            html: message.html || message.text || "",
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        console.log("✅ Email sent successfully to:", to);
        return info;
    } catch (err) {
        console.error("❌ Failed to send email:", err.message || err);
        // Don't throw - let registration succeed even if email fails
        // The user can request resend verification email later
        throw err; // Still throw so calling code knows email failed, but registration route handles it gracefully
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

async function sendOTPEmail(to, otp, purpose = 'password-reset') {
    const purposeText = purpose === 'password-reset' 
        ? 'Password Reset' 
        : 'Email Verification';
    
    const message = {
        subject: `LearnPath - ${purposeText} OTP`,
        html: `
  <div style="font-family: Arial, sans-serif; background-color:#f9fafb; padding:30px;">
    <div style="max-width:600px; margin:auto; background:white; border-radius:10px; padding:25px; box-shadow:0 2px 6px rgba(0,0,0,0.1);">
      <h2 style="color:#2a6ef7; text-align:center;">${purposeText} Request 🔐</h2>
      <p>Hi there,</p>
      <p>You've requested a ${purposeText.toLowerCase()} for your LearnPath account. Use the OTP below to proceed:</p>

      <div style="text-align:center; margin:30px 0;">
        <div style="background:linear-gradient(135deg, #667eea 0%, #764ba2 100%); color:white; padding:20px 40px; border-radius:10px; display:inline-block;">
          <p style="margin:0; font-size:14px; letter-spacing:2px; font-weight:bold; font-size:32px; letter-spacing:8px;">
            ${otp}
          </p>
        </div>
      </div>

      <p style="background:#fef3c7; padding:15px; border-radius:8px; border-left:4px solid #f59e0b;">
        <strong>⚠️ Important:</strong> This OTP will expire in <strong>10 minutes</strong>. Do not share this code with anyone.
      </p>

      <p style="margin-top:20px; font-size:14px; color:#555;">
        If you didn't request this ${purposeText.toLowerCase()}, please ignore this email or contact our support team immediately.
      </p>

      <p style="margin-top:25px; font-size:14px; color:#555;">
        Best regards,<br>
        <strong>The LearnPath Team</strong><br>
        <a href="https://www.learnpath.com" style="color:#2a6ef7; text-decoration:none;">www.learnpath.com</a>
      </p>
    </div>

    <p style="text-align:center; font-size:12px; color:#999; margin-top:20px;">
      This is an automated email. Please do not reply to this message.<br>
      © ${new Date().getFullYear()} LearnPath. All rights reserved.
    </p>
  </div>
  `,
        text: `
${purposeText} Request

You've requested a ${purposeText.toLowerCase()} for your LearnPath account.

Your OTP is: ${otp}

This OTP will expire in 10 minutes. Do not share this code with anyone.

If you didn't request this, please ignore this email or contact support.

Best regards,
The LearnPath Team
www.learnpath.com
  `,
    };

    return sendMail(to, message);
}

async function sendVerificationEmail(to, verificationToken, userType = 'student', userName = '') {
    // Determine verification URL based on user type
    const verificationUrl = userType === 'company'
        ? `${process.env.Frontend_Url || "http://localhost:5173"}/company/verify-email?token=${verificationToken}`
        : `${process.env.Frontend_Url || "http://localhost:5173"}/verify-email?token=${verificationToken}`;
    
    const greeting = userName ? `Hi ${userName},` : 'Hi there,';
    const platformName = userType === 'company' ? 'Company Portal' : 'LearnPath';
    
    const message = {
        subject: `${platformName} - Verify Your Email Address`,
        html: `
  <div style="font-family: Arial, sans-serif; background-color:#f9fafb; padding:30px;">
    <div style="max-width:600px; margin:auto; background:white; border-radius:10px; padding:25px; box-shadow:0 2px 6px rgba(0,0,0,0.1);">
      <h2 style="color:#2a6ef7; text-align:center;">Verify Your Email Address ✉️</h2>
      <p>${greeting}</p>
      <p>Thank you for signing up for ${platformName}! To complete your registration, please verify your email address by clicking the button below:</p>

      <div style="text-align:center; margin:30px 0;">
        <a href="${verificationUrl}"
           style="background:linear-gradient(135deg, #667eea 0%, #764ba2 100%); color:white; text-decoration:none; padding:15px 30px; border-radius:8px; display:inline-block; font-weight:bold;">
          Verify Email Address
        </a>
      </div>

      <p style="font-size:14px; color:#666; margin-top:20px;">
        Or copy and paste this link into your browser:
      </p>
      <p style="font-size:12px; color:#999; word-break:break-all; background:#f5f5f5; padding:10px; border-radius:5px;">
        ${verificationUrl}
      </p>

      <p style="background:#fef3c7; padding:15px; border-radius:8px; border-left:4px solid #f59e0b; margin-top:20px;">
        <strong>⚠️ Important:</strong> This verification link will expire in <strong>24 hours</strong>. If you didn't create an account, please ignore this email.
      </p>

      <p style="margin-top:25px; font-size:14px; color:#555;">
        Best regards,<br>
        <strong>The ${platformName} Team</strong><br>
        <a href="https://www.learnpath.com" style="color:#2a6ef7; text-decoration:none;">www.learnpath.com</a>
      </p>
    </div>

    <p style="text-align:center; font-size:12px; color:#999; margin-top:20px;">
      This is an automated email. Please do not reply to this message.<br>
      © ${new Date().getFullYear()} ${platformName}. All rights reserved.
    </p>
  </div>
  `,
        text: `
Verify Your Email Address

Thank you for signing up for ${platformName}! To complete your registration, please verify your email address by clicking the link below:

${verificationUrl}

This verification link will expire in 24 hours. If you didn't create an account, please ignore this email.

Best regards,
The ${platformName} Team
www.learnpath.com
  `,
    };

    return sendMail(to, message);
}

module.exports = { sendMail, welcomeEmail, sendOTPEmail, sendVerificationEmail };
