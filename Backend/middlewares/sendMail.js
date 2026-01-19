import { createTransport } from "nodemailer";

const sendMail = async (email, subject, otp) => {
  try {
    const transport = createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // ✅ REQUIRED for port 465
      auth: {
        user: process.env.USER,      // your gmail
        pass: process.env.PASSWORD,  // app password
      },
    });

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>OTP Verification</title>

  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea, #764ba2);
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .card {
      background: #ffffff;
      max-width: 420px;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      text-align: center;
    }
    .logo {
      font-size: 28px;
      font-weight: 700;
      color: #764ba2;
    }
    .otp-box {
      margin: 25px auto;
      padding: 15px 0;
      font-size: 36px;
      font-weight: bold;
      letter-spacing: 6px;
      color: #ffffff;
      background: linear-gradient(135deg, #667eea, #764ba2);
      border-radius: 10px;
      width: 80%;
    }
    p {
      color: #666;
      font-size: 15px;
    }
    .note {
      font-size: 13px;
      color: #999;
    }
  </style>
</head>

<body>
  <div class="card">
    <div class="logo">🔐 AI Chatbot</div>
    <h2>OTP Verification</h2>

    <p>Hello <strong>${email}</strong>,</p>
    <p>Use the OTP below to verify your account:</p>

    <div class="otp-box">${otp}</div>

    <p class="note">
      This OTP is valid for 5 minutes. Do not share it.
    </p>
  </div>
</body>
</html>`;

    await transport.sendMail({
      from: `"AI Chatbot" <${process.env.USER}>`, // ✅ required
      to: email,
      subject: subject,
      html: html,
    });

    console.log("✅ OTP email sent successfully");
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error;
  }
};

export default sendMail;
