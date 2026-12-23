
require('dotenv').config();
const mysql = require('mysql2');

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 4000,

    // Enable secure TLS connection to TiDB Cloud
    ssl: {
        minVersion: 'TLSv1.2'
    },

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test database connection
db.getConnection((err, connection) => {

    if (err) {
        console.error('Database connection failed:', err.message);
        return;
    }

    console.log('TiDB Cloud connected successfully!');

    connection.release();
});

module.exports = db;
