require('dotenv').config();
console.log(
    'JWT_SECRET loaded:',
    Boolean(process.env.JWT_SECRET)
);
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const verifyAdmin = require('./middleware/authMiddleware');

const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)
    : require('./firebase-service-account.json');


const db = require('./db');

const app = express();

// Initialize Firebase Admin SDK
initializeApp({
    credential: cert(serviceAccount)
});

// Middleware
app.use(cors({
    origin: [
        'http://localhost:5173',
        'https://portfolio-admin-auth-8a41c.web.app',
        'https://my-portfolio-2xl4.netlify.app'
    ]
}));

app.use(express.json());

// Test backend
app.get('/', (req, res) => {
    res.send('Portfolio Backend is Running!');
});

// Test database
app.get('/test-db', (req, res) => {
    db.query('SELECT 1 AS result', (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: 'Database connection failed'
            });
        }

        res.json({
            message: 'MySQL database connected successfully!',
            data: results
        });
    });
});

// Contact API
app.post('/api/contacts', (req, res) => {

    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required'
        });
    }

    const sql = `
        INSERT INTO contacts
        (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, subject, message], (err, result) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: 'Failed to save contact message'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Contact message saved successfully!',
            contactId: result.insertId
        });
    });
});

// ADMIN LOGIN API

// ADMIN LOGIN API
app.post('/api/admin/login', (req, res) => {

    const { usernameOrEmail, password } = req.body;

    if (!usernameOrEmail || !password) {
        return res.status(400).json({
            success: false,
            message: 'Username/email and password are required'
        });
    }

    const loginValue = usernameOrEmail.trim();

    // Find admin using either name or email
    const sql = `
        SELECT * FROM admins
        WHERE LOWER(name) = LOWER(?)
        OR LOWER(email) = LOWER(?)
    `;

    db.query(sql, [loginValue, loginValue], async (err, results) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: 'Database error'
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid username/email or password'
            });
        }

        const admin = results[0];

        try {
            const isMatch = await bcrypt.compare(
                password,
                admin.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid username/email or password'
                });
            }

            if (!process.env.JWT_SECRET) {
                throw new Error('JWT_SECRET is missing');
            }

            const token = jwt.sign(
                {
                    id: admin.id,
                    email: admin.email
                },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            res.json({
                success: true,
                message: 'Admin login successful!',
                token,
                admin: {
                    id: admin.id,
                    name: admin.name,
                    email: admin.email
                }
            });

        } catch (error) {
            console.error(error);

            res.status(500).json({
                success: false,
                message: 'Login failed'
            });
        }
    });
});



// ADMIN MOBILE OTP LOGIN API
app.post('/api/admin/phone-login', async (req, res) => {
    try {
        const { idToken } = req.body;

        if (!idToken) {
            return res.status(400).json({
                success: false,
                message: 'Firebase ID token is required'
            });
        }

        // Verify Firebase ID token
        const decodedToken = await getAuth().verifyIdToken(idToken);

        const phone = decodedToken.phone_number;

        if (!phone) {
            return res.status(401).json({
                success: false,
                message: 'Phone number not verified'
            });
        }

        // Find admin using verified phone number
        const sql = 'SELECT * FROM admins WHERE phone = ?';

        db.query(sql, [phone], (err, results) => {
            if (err) {
                console.error('Database error:', err);

                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: 'This mobile number is not registered as an admin'
                });
            }

            const admin = results[0];

            // Generate existing application JWT
            const token = jwt.sign(
                {
                    id: admin.id,
                    email: admin.email
                },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
            );

            return res.json({
                success: true,
                message: 'Mobile login successful!',
                token,
                admin: {
                    id: admin.id,
                    name: admin.name,
                    email: admin.email
                }
            });
        });

    } catch (error) {
        console.error('Mobile login error:', error);

        return res.status(401).json({
            success: false,
            message: 'Invalid Firebase authentication token'
        });
    }
});


// GET ALL CONTACT MESSAGES
app.get('/api/contacts', verifyAdmin, (req, res) => {
    const sql = 'SELECT * FROM contacts ORDER BY created_at DESC';

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: 'Failed to fetch contacts'
            });
        }

        res.json({
            success: true,
            contacts: results
        });
    });
});


// DELETE CONTACT MESSAGE
app.delete('/api/contacts/:id', verifyAdmin, (req, res) => {

    const { id } = req.params;

    const sql = 'DELETE FROM contacts WHERE id = ?';

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: 'Failed to delete contact message'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Contact message not found'
            });
        }

        res.json({
            success: true,
            message: 'Contact message deleted successfully!'
        });
    });
});



// UPDATE CONTACT MESSAGE
app.put('/api/contacts/:id', verifyAdmin, (req, res) => {
    const { id } = req.params;
    const { name, email, subject, message } = req.body;

    const sql = `
        UPDATE contacts
        SET name = ?, email = ?, subject = ?, message = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, subject, message, id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: 'Failed to update contact message'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Contact message not found'
            });
        }

        res.json({
            success: true,
            message: 'Contact message updated successfully!'
        });
    });
});
// SUBMIT HIRING REQUEST
app.post('/api/hiring-requests', (req, res) => {

    const {
        company_name,
        designation,
        salary_ctc,
        contact_person,
        email,
        phone,
        message
    } = req.body;

    if (
        !company_name ||
        !designation ||
        !salary_ctc ||
        !contact_person ||
        !email
    ) {
        return res.status(400).json({
            message: 'Please fill all required fields'
        });
    }

    const sql = `
        INSERT INTO hiring_requests
        (company_name, designation, salary_ctc, contact_person, email, phone, message)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            company_name,
            designation,
            salary_ctc,
            contact_person,
            email,
            phone || null,
            message || null
        ],
        (err, result) => {

            if (err) {
                console.error('Hiring request error:', err);

                return res.status(500).json({
                    message: 'Failed to submit hiring request'
                });
            }

            res.status(201).json({
                message: 'Hiring request submitted successfully!',
                id: result.insertId
            });

        }
    );

});

// GET ALL HIRING REQUESTS
app.get('/api/hiring-requests', verifyAdmin, (req, res) => {

    const sql = `
        SELECT * FROM hiring_requests
        ORDER BY created_at DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            console.error('Hiring requests fetch error:', err);

            return res.status(500).json({
                success: false,
                message: 'Failed to fetch hiring requests'
            });
        }

        res.json({
            success: true,
            hiringRequests: results
        });
    });

});

// Start server - keep this at the bottom
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
