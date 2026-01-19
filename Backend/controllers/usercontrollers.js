import { Usermodal } from "../models/User.js";
import sendMail from "../middlewares/sendMail.js";
import jwt from "jsonwebtoken";

export const loginuser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Enter the email first",
      });
    }

    let user = await Usermodal.findOne({ email });

    if (!user) {
      user = await Usermodal.create({ email });
    }

    // ✅ Correct OTP generation
    const otp = Math.floor(100000 + Math.random() * 900000);

    // ✅ Clean JWT
    const token = jwt.sign(
      { userId: user._id, otp },
      process.env.SECRET,
      { expiresIn: "5m" }
    );

    await sendMail(email, "Chatbot Login OTP", otp);

    res.status(200).json({
      message: "OTP sent to your email",
      token,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Some error occurred in login",
    });
  }
};


export const verifyUser = async (req, res) => {
  try {
    const { otp, token } = req.body;

    if (!otp || !token) {
      return res.status(400).json({
        message: "OTP and token are required",
      });
    }

    // ✅ Verify token
    const decoded = jwt.verify(token, process.env.SECRET);

    const { userId, otp: storedOtp } = decoded;

    // ✅ Compare OTP
    if (Number(otp) !== Number(storedOtp)) {
      return res.status(401).json({
        message: "Invalid OTP",
      });
    }

    // ✅ Get user
    const user = await Usermodal.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // ✅ OTP verified successfully
    res.status(200).json({
      message: "User verified successfully",
      user,
    });

  } catch (error) {
    console.error(error);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "OTP expired. Please login again.",
      });
    }

    res.status(500).json({
      message: "OTP verification failed",
    });
  }
};
