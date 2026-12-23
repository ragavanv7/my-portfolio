import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    RecaptchaVerifier,
    signInWithPhoneNumber
} from 'firebase/auth';

import { auth } from '../firebase';
import '../assets/css/Admin.css';

function Admin() {
    const navigate = useNavigate();

    const [usernameOrEmail, setUsernameOrEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const [showMobileLogin, setShowMobileLogin] = useState(false);
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [confirmation, setConfirmation] = useState(null);

    // EMAIL AND PASSWORD LOGIN
    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage('');
        setLoading(true);

        try {
            const response = await fetch(
                'https://my-portfolio-g2sv.onrender.com/api/admin/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                    usernameOrEmail,
                    password
                })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success || !data.token) {
                setMessage(data.message || 'Login failed');
                return;
            }

            localStorage.setItem('adminToken', data.token);
            localStorage.setItem(
                'adminInfo',
                JSON.stringify(data.admin)
            );

            navigate('/admin-dashboard');

        } catch (error) {
            console.error('Login error:', error);
            setMessage('Unable to connect to server.');
        } finally {
            setLoading(false);
        }
    };

    // SEND OTP
    const sendOTP = async () => {
        setMessage('');

        if (!/^[6-9]\d{9}$/.test(phone)) {
            setMessage('Please enter a valid 10-digit Indian mobile number.');
            return;
        }

        // Automatically add India's country code
        const formattedPhone = `+91${phone}`;

        setLoading(true);

        try {
            if (!window.recaptchaVerifier) {
                window.recaptchaVerifier = new RecaptchaVerifier(
                    auth,
                    'recaptcha-container',
                    {
                        size: 'normal'
                    }
                );
            }

            const appVerifier = window.recaptchaVerifier;

            const result = await signInWithPhoneNumber(
                auth,
                formattedPhone,
                appVerifier
            );

            setConfirmation(result);
            setMessage('OTP sent successfully.');

        } catch (error) {
            console.error('OTP error:', error);

            setMessage(error.message || 'Unable to send OTP.');

            window.recaptchaVerifier?.clear();
            window.recaptchaVerifier = null;

        } finally {
            setLoading(false);
        }
    };

    // VERIFY OTP
    const verifyOTP = async () => {
        setMessage('');

        if (!/^\d{6}$/.test(otp)) {
            setMessage('Please enter a valid 6-digit OTP.');
            return;
        }

        if (!confirmation) {
            setMessage('Please request an OTP first.');
            return;
        }

        setLoading(true);

        try {
            const result = await confirmation.confirm(otp);

            const idToken = await result.user.getIdToken();

            // VERIFY WITH BACKEND
            const response = await fetch(
                'https://my-portfolio-g2sv.onrender.com/api/admin/phone-login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ idToken })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success || !data.token) {
                setMessage(data.message || 'Admin verification failed.');
                return;
            }

            localStorage.setItem('adminToken', data.token);
            localStorage.setItem(
                'adminInfo',
                JSON.stringify(data.admin)
            );

            navigate('/admin-dashboard');

        } catch (error) {
            console.error('Verification error:', error);
            setMessage('Invalid OTP or authentication failed.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-container">
            <div className="admin-login-box">

                <h2>Admin Login</h2>
                <p>Login to access your dashboard</p>

                {!showMobileLogin ? (
                    <>
                        {/* EMAIL LOGIN */}
                        <form onSubmit={handleLogin}>

                            <div className="admin-input-group">
                            <label>Username or Email</label>

                            <input
                                type="text"
                                placeholder="Enter username or email"
                                value={usernameOrEmail}
                                onChange={(e) =>
                                    setUsernameOrEmail(e.target.value)
                                }
                                required
                            />
                        </div>

                            <div className="admin-input-group">
                                <label>Password</label>

                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <button type="submit" disabled={loading}>
                                {loading ? 'Logging in...' : 'Login'}
                            </button>

                        </form>

                        <div className="admin-login-divider">
                            OR
                        </div>

                        <button
                            type="button"
                            className="mobile-login-button"
                            onClick={() => {
                                setMessage('');
                                setShowMobileLogin(true);
                            }}
                        >
                            Login with Mobile Number
                        </button>
                    </>
                ) : (
                    <>
                        {/* MOBILE LOGIN */}

                        <div className="admin-input-group">
                            <label>Mobile Number</label>

                            <input
                                type="tel"
                                inputMode="numeric"
                                placeholder="Enter 10-digit mobile number"
                                value={phone}
                                maxLength={10}
                                onChange={(e) => {
                                    setPhone(
                                        e.target.value
                                            .replace(/\D/g, '')
                                            .slice(0, 10)
                                    );
                                }}
                                disabled={!!confirmation}
                            />
                        </div>

                        <div id="recaptcha-container"></div>

                        {!confirmation ? (
                            <button
                                type="button"
                                onClick={sendOTP}
                                disabled={loading}
                            >
                                {loading
                                    ? 'Sending OTP...'
                                    : 'Send OTP'}
                            </button>
                        ) : (
                            <>
                                <div className="admin-input-group">
                                    <label>Enter OTP</label>

                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        placeholder="Enter 6-digit OTP"
                                        value={otp}
                                        maxLength={6}
                                        onChange={(e) => {
                                            setOtp(
                                                e.target.value
                                                    .replace(/\D/g, '')
                                                    .slice(0, 6)
                                            );
                                        }}
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={verifyOTP}
                                    disabled={loading}
                                >
                                    {loading
                                        ? 'Verifying...'
                                        : 'Verify OTP'}
                                </button>
                            </>
                        )}

                        <button
                            type="button"
                            className="back-login-button"
                            onClick={() => {
                                setShowMobileLogin(false);
                                setConfirmation(null);
                                setPhone('');
                                setOtp('');
                                setMessage('');

                                window.recaptchaVerifier?.clear();
                                window.recaptchaVerifier = null;
                            }}
                        >
                            Back to Email Login
                        </button>
                    </>
                )}

                {message && (
                    <p className="admin-login-message">
                        {message}
                    </p>
                )}

            </div>
        </div>
    );
}

export default Admin;