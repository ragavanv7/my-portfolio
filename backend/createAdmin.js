require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

require('dotenv').config();

const adminName = 'Ragavan';
const adminEmail = 'ragavanvenkatesan2002@gmail.com';
const adminPassword = process.env.ADMIN_PASSWORD;

if (!adminPassword) {
    throw new Error('ADMIN_PASSWORD is missing from .env file');
}

async function createAdmin() {
    try {
        const hashedPassword = await bcrypt.hash(adminPassword, 12);

        const sql = `
            INSERT INTO admins (name, email, password)
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [adminName, adminEmail, hashedPassword],
            (err, result) => {
                if (err) {
                    console.error('Admin creation failed:', err.message);
                } else {
                    console.log('Admin account created successfully!');
                    console.log('Admin ID:', result.insertId);
                }

                db.end();
            }
        );

    } catch (error) {
        console.error(error);
        db.end();
    }
}

createAdmin();
