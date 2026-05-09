const { Pool } = require('pg');
require('dotenv').config();

let currentDatabase = process.env.DB_NAME;
let pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: currentDatabase,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

function setDatabase(database) {
    currentDatabase = database;
    pool = new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: currentDatabase,
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT,
    });
}

module.exports = {
    query: (text, params) => pool.query(text, params),
    getClient: () => pool.connect(),
    setDatabase: setDatabase
};
