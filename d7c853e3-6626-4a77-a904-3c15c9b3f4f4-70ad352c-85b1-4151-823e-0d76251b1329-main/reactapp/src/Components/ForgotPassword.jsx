import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// import logo from "../assets/images/logo.jpg";
import forgotPassword from "../assets/forget-password.jpg";
import "./ForgotPassword.css";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verifiedUser, setVerifiedUser] = useState(null);
  const [errors, setErrors] = useState({});

  const validateEmail = () => {
    const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
    if (!email) return "Email is required";
    if (!emailRegex.test(email)) return "Invalid email format";
    return "";
  };

  const validatePasswords = () => {
    const errors = {};
    if (!newPassword) errors.newPassword = "New password is required";
    if (!confirmPassword) errors.confirmPassword = "Please confirm your password";
    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
    return errors;
  };

  const handleVerify = async () => {
    const emailError = validateEmail();
    setErrors((prev) => ({ ...prev, email: emailError }));

    if (emailError) return;

    try {
      const res = await axios.post(
        "https://8080-eceeaeccefccdefbebddafeffadcbedb.premiumproject.examly.io/api/v1/user/verifyEmail",
        { email }
      );

      if (res.data.verified) {
        setVerifiedUser({ email });
        setErrors((prev) => ({ ...prev, email: "" }));
        toast.success("Email verified!")
      } else {
        setVerifiedUser(null);
        toast.error(`User not found with email ${email}`)
      }
    } catch (err) {
      if (err.response?.status === 404) {
        setVerifiedUser(null);
        toast.error(`User not found with email ${email}`)
      } else {
        toast.error(err.message)
      }
    }
  };

  const handleResetPassword = async () => {
    const emailError = validateEmail();
    const passwordErrors = validatePasswords();
    const allErrors = { email: emailError, ...passwordErrors };
    setErrors(allErrors);

    const noErrors = Object.values(allErrors).every((err) => err === "");
    if (noErrors && verifiedUser) {
      try {
        await axios.post("https://8080-eceeaeccefccdefbebddafeffadcbedb.premiumproject.examly.io/api/v1/user/reset-password", {
          email: verifiedUser.email,
          password: newPassword,
        });
        toast.success("Password changed!")
      } catch (err) {
        console.error("Error resetting password:", err);
        toast.error(`Failed to reset password. Please try again.`)

      }
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="forgot-container">
        <div className="forgot-box">
          <div className="left-side">
            {/* <img src={logo} alt="PawMart Logo" className="pawmart-logo" /> */}
            <h2 style={{ textAlign: "center" }}>Forgot Password</h2>
            <p style={{ textAlign: "center",color: "#666", fontSize: "14px" }}>Enter your email to reset your password.</p>

            <label>Email<span>*</span></label>
            <div className="email-verification">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@gmail.com" />
              <button className="verify-btn" onClick={handleVerify}>Verify</button>
            </div>
            {errors.email && <p className="error">{errors.email}</p>}

            <label>New Password<span>*</span></label>
            <input type="password" disabled={verifiedUser===null} placeholder="Enter new password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            {errors.newPassword && <p className="error">{errors.newPassword}</p>}

            <label>Confirm New Password<span>*</span></label>
            <input type="password"  disabled={verifiedUser===null} placeholder="Re-enter new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}

            <button className="reset-btn"  disabled={verifiedUser===null} onClick={handleResetPassword}>Reset Password</button>

            <p className="login-link">Remembered your password? <a href="/login">Login</a></p>
          </div>
          <div className="right-side"><img src={forgotPassword} alt="Illustration" className="illustration" /></div>
        </div>
      </div>
    </>
  );
}

export default ForgotPassword;