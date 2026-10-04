import React, { useState } from 'react';
import axios from 'axios';
import './Signup.css';
import { useNavigate, Link } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Signup() {
    const apiUrl = 'https://8080-eceeaeccefccdefbebddafeffadcbedb.premiumproject.examly.io';
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
        role: '',
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const togglePasswordVisibility = () => setShowPassword(prev => !prev);
    const toggleConfirmPasswordVisibility = () => setShowConfirmPassword(prev => !prev);

    const validate = () => {
        const newErrors = {};
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
        const mobileRegex = /^[0-9]{10}$/;

        if (!formData.username.trim()) newErrors.username = "User Name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email format";
        if (!formData.mobile.trim()) newErrors.mobile = "Mobile Number is required";
        else if (!mobileRegex.test(formData.mobile)) newErrors.mobile = "Mobile number must be 10 digits";
        if (!formData.password) newErrors.password = "Password is required";
        else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
        if (!formData.confirmPassword) newErrors.confirmPassword = "Confirm Password is required";
        else if (formData.confirmPassword !== formData.password) newErrors.confirmPassword = "Passwords do not match";
        if (!formData.role) newErrors.role = "Role is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const userData = {
            userName: formData.username,
            email: formData.email,
            mobile: formData.mobile,
            password: formData.password,
            role: formData.role
        };

        try {
            const response = await axios.post(
                `${apiUrl}/api/v1/user/signup`,
                { ...userData }
            );

            if (response.status === 200) {
                toast.success("Registration Successful!");
                setFormData({
                    username: '',
                    email: '',
                    mobile: '',
                    password: '',
                    confirmPassword: '',
                    role: '',
                });
                setErrors({});
                navigate('/login');
            } else {
                toast.error(response);
            }

        } catch (error) {
            console.error("Signup error:", error);
            if (error.response?.status === 409) {
                const msg = error.response.data?.message?.toLowerCase();
                if (msg.includes("email")) toast.error("Email already registered!");
                else if (msg.includes("username")) toast.error("Username already exists!");
                else if (msg.includes("mobile")) toast.error("Mobile number already in use!");
                else toast.error("A user with these details already exists.");
            } else if (error.response?.status >= 500) {
                toast.error(error.response);
            }
            else {
                toast.error("Something went wrong. Please try again.");
            }
        }
    };

    return (
        <div className="signup-wrapper">
            <ToastContainer />
            <h2 style={{ color: "white" }}>Welcome to the world of Farm Livestocks</h2>
            <form className="signup-form" onSubmit={handleSubmit} aria-labelledby="signup-title">
                <h1 id="signup-title">Signup</h1>

                <input
                    name="username"
                    placeholder="User Name"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                    aria-label="User Name"
                    aria-required="true"
                    aria-invalid={!!errors.username}
                />
                {errors.username && <p className="error" role="alert">{errors.username}</p>}

                <input
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-label="Email"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                />
                {errors.email && <p className="error" role="alert">{errors.email}</p>}
                <input
                    name="mobile"
                    placeholder="Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    aria-label="Mobile Number"
                    aria-required="true"
                    aria-invalid={!!errors.mobile}
                    aria-describedby="mobile-error"
                />
                {errors.mobile && (
                    <p id="mobile-error" className="error">
                        {errors.mobile}
                    </p>
                )}


                <div className="password-field">
                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        autoComplete="new-password"
                        aria-label="Password"
                        aria-required="true"
                        aria-invalid={!!errors.password}
                    />
                    <span
                        onClick={togglePasswordVisibility}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                togglePasswordVisibility();
                            }
                        }}
                        className="toggle-text"
                        role="button"
                        tabIndex="0"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? "Hide" : "Show"}
                    </span>
                </div>
                {errors.password && <p className="error" role="alert">{errors.password}</p>}

                <div className="password-field">
                    <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        autoComplete="new-password"
                        aria-label="Confirm Password"
                        aria-required="true"
                        aria-invalid={!!errors.confirmPassword}
                    />
                    <span
                        onClick={toggleConfirmPasswordVisibility}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                toggleConfirmPasswordVisibility();
                            }
                        }}
                        className="toggle-text"
                        role="button"
                        tabIndex="0"
                        aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                    >
                        {showConfirmPassword ? "Hide" : "Show"}
                    </span>
                </div>
                {errors.confirmPassword && <p className="error" role="alert">{errors.confirmPassword}</p>}

                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    aria-label="Select Role"
                    aria-required="true"
                    aria-invalid={!!errors.role}
                >
                    <option value="">Select Role</option>
                    <option value="Owner">Owner</option>
                    <option value="Supplier">Supplier</option>
                </select>
                {errors.role && <p className="error" role="alert">{errors.role}</p>}

                <button type="submit" aria-label="Submit Signup Form">Submit</button>

                <p className="login-link">
                    Already have an Account? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    );
}

export default Signup;